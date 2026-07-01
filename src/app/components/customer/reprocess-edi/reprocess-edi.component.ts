import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { BehaviorSubject, map } from 'rxjs';

import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { ReprocessEDI } from 'src/app/core/models/customer/edi.model';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { EdiService } from 'src/app/core/services/customer/edi/edi.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { IMAGE_SRC, NO_RESULTS } from '../../shared/shared-constants';
import { TableHeaderDropdownComponent } from '../../shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { TablePaginationComponent } from '../../shared/table/components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '../../shared/table/components/table-search-component/table-search.component';
import { TableComponent } from '../../shared/table/components/table/table.component';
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
    ReactiveFormsModule,
    TableComponent,
    IonButton,
    IonIcon,
    TableSearchComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
  ],
  templateUrl: './reprocess-edi.component.html',
  styleUrl: './reprocess-edi.component.scss',
})
export class ReprocessEdiComponent implements OnInit {
  @ViewChild('childTable') childTable!: TableComponent; // Reference to the child component

  commonUtils = inject(CommonUtils);
  private destroy = inject(DestroyRef);
  private userService = inject(UserService);
  private readonly _dialog = inject(MatDialog);
  private readonly _ediService = inject(EdiService);

  readonly SRC = IMAGE_SRC;
  readonly NO_RESULTS = NO_RESULTS;
  readonly CONST = { ...CONST };
  readonly ColumnText = ColumnText;

  readonly ColumnIds = ColumnIds;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly sortOption = SORT_OPTIONS;

  tableData!: ReprocessEDI[];
  dropdownOpen = [false, false];

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  // Create column search objects
  createAdminTableColumn(columnId: string) {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  // Create admin table columns
  equipmentNumberData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_NUMBER);
  originSortData = this.createAdminTableColumn(ColumnIds.ORIGIN_SORT);
  destinationMnemonicData = this.createAdminTableColumn(
    ColumnIds.DESTINATION_MNEMONIC,
  );
  destinationSortData = this.createAdminTableColumn(ColumnIds.DESTINATION_SORT);

  ngOnInit() {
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

  subscribeToEDIService() {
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

  search() {
    this.commonUtils.searchFilter(
      [this.equipmentNumberData, this.destinationMnemonicData],
      this.childTable?.dataSource,
      [this.originSortData, this.destinationSortData],
    );
  }

  /**
   * Triggers when a dropdown option is checked/unchecked
   *
   * @param {*} $event
   * @param {AdminTableColumn} field
   * @memberof OutboundScanTableComponent
   */
  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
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

  /**
   * Returns Sort for given acronyms
   *
   * @param {string} sort
   * @return {*}  {string}
   * @memberof ReprocessEdiComponent
   */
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

  editEDI(reprocessEDI: ReprocessEDI, index: number) {
    this._dialog
      .open(EditEdiComponent, {
        width: '25.63rem',
        disableClose: true,
        data: reprocessEDI,
      })
      .afterClosed()
      .subscribe((resp) => {
        const tableData = this.childTable?.dataSource?.data;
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
        if (this.childTable) {
          tableData[index] = {
            ...reprocessEDI,
            ...resp,
          };
          this.childTable.dataSource.data = [...tableData];
        }
      });
  }
}
