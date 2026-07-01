import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import type { ReprocessEDI } from '@models/customer/edi.model';
import { UserService } from '@services/admin/user/user.service';
import { EdiService } from '@services/customer/edi/edi.service';
import { NO_RESULTS } from '@shared/shared-constants';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { TableComponent } from '@table-components/table/table.component';
import { CommonUtils } from '@utils/common/common.utils';
import { BehaviorSubject, map } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { EditEdiComponent } from './edit-edi/edit-edi.component';
import {
  COLUMN_CONFIG,
  ColumnIds,
  ColumnText,
  CONST,
  SORT_OPTIONS,
  SORTS_TYPE,
} from './reprocess-edi.constants';

@Component({
  selector: 'app-reprocess-edi',
  imports: [
    IonButton,
    IonIcon,
    ReactiveFormsModule,
    TableComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
  templateUrl: './reprocess-edi.component.html',
  styleUrl: './reprocess-edi.component.scss',
})
export class ReprocessEdiComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly _dialog = inject(MatDialog);
  private readonly _ediService = inject(EdiService);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);

  readonly childTable = viewChild<TableComponent>('childTable');

  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = { ...CONST };
  readonly NO_RESULTS = NO_RESULTS;
  readonly sortOption = SORT_OPTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly ColumnIds = ColumnIds;
  readonly ColumnText = ColumnText;
  tableData!: ReprocessEDI[];
  dropdownOpen = [false, false];

  readonly displayedColumns = Object.values(ColumnIds);
  destinationMnemonicData = this.createAdminTableColumn(
    ColumnIds.DESTINATION_MNEMONIC,
  );
  destinationSortData = this.createAdminTableColumn(ColumnIds.DESTINATION_SORT);
  equipmentNumberData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_NUMBER);
  originSortData = this.createAdminTableColumn(ColumnIds.ORIGIN_SORT);

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.subscribeToEDIService();
        }),
      )
      .subscribe();
  }

  editEDI(reprocessEDI: ReprocessEDI, index: number): void {
    this._dialog
      .open(EditEdiComponent, {
        width: '25.63rem',
        disableClose: true,
        data: reprocessEDI,
      })
      .afterClosed()
      .subscribe((resp) => {
        const childTable = this.childTable();
        const tableData = childTable?.dataSource?.data;
        const request: ReprocessEDI = {
          id: reprocessEDI.id,
          processingTime: reprocessEDI.processingTime,
          error: reprocessEDI.error,
          scanMsgTxt: reprocessEDI.scanMsgTxt,
          equipmentNumber: resp.equipmentNumber,
          originSort: resp.originSort,
          destinationMnemonic: resp.destinationMnemonic,
          destinationSort: resp.destinationSort,
        };
        this._ediService
          .editEDI(request)
          .pipe(
            takeUntilDestroyed(this.destroy),
            map((data) => {
              if (data.code === 200) {
                this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
              }
            }),
          )
          .subscribe();
        if (childTable && tableData) {
          tableData[index] = {
            ...reprocessEDI,
            ...resp,
          };
          childTable.dataSource.data = [...tableData];
        }
      });
  }

  getSort(sort: string): string {
    switch (sort) {
      case SORTS_TYPE.SUNRISE:
        return 'S';
      case SORTS_TYPE.MORNING:
        return 'M';
      case SORTS_TYPE.DAY:
        return 'D';
      case SORTS_TYPE.TWILIGHT:
        return 'T';
      case SORTS_TYPE.NIGHT:
        return 'N';
      case SORTS_TYPE.PRELOAD:
        return 'P';
      case SORTS_TYPE.LOCAL:
        return 'L';
      case SORTS_TYPE.AFTERNOON:
        return 'A';
      default:
        return '';
    }
  }

  search(): void {
    const childTable = this.childTable();
    if (!childTable) {
      return;
    }

    this.commonUtils.searchFilter(
      [this.equipmentNumberData, this.destinationMnemonicData],
      childTable.dataSource,
      [this.originSortData, this.destinationSortData],
    );
  }

  onStatusChangeForDropdowns(
    $event: string | string[],
    field: TableColumn,
  ): void {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case ColumnIds.ORIGIN_SORT:
        this.originSortData.formControl.setValue($event as string);
        break;
      case ColumnIds.DESTINATION_SORT:
        this.destinationSortData.formControl.setValue($event as string);
        break;
    }
    this.search();
  }

  subscribeToEDIService(): void {
    this._ediService
      .getEDIs()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((data) => {
          this.tableData = data.response.reprocessEDIs;
          if (!this.tableData.length) {
            this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
          }
        }),
      )
      .subscribe();
  }

  private createAdminTableColumn(columnId: string): any {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }
}
