import { DatePipe, formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { UserService } from '@services/admin/user/user.service';
import { EndOutboundScanGleService } from '@services/position-operations/end-outbound-scan-gle/end-outbound-scan-gle.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { ExcelIconComponent } from '@table-components/table-header/excel-icon/excel-icon.component';
import { FilterIconComponent } from '@table-components/table-header/filter-icon/filter-icon.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonUtils } from '@utils/common/common.utils';
import { DataUtils } from '@utils/data/data.utils';
import { map, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { ConfirmEndOfOutboundModalComponent } from './confirm-end-of-outbound-modal/confirm-end-of-outbound-modal.component';
import {
  ColumnIds,
  ColumnText,
  CONST,
  EXCEL_FILE_NAME,
  ExportColumnText,
} from './end-outbound-scan-gle.constant';
import type { EndOutboundScan } from './end-outbound-scan-gle.model';

@Component({
  selector: 'app-end-outbound-scan-gle',
  templateUrl: './end-outbound-scan-gle.component.html',
  styleUrls: ['./end-outbound-scan-gle.component.scss'],
  imports: [
    DatePipe,
    ExcelIconComponent,
    FilterIconComponent,
    FormDatePickerComponent,
    IonButton,
    IonCol,
    IonRow,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatNoDataRow,
    MatRow,
    MatRowDef,
    MatTable,
    NoResultsFoundComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class EndOutboundScanGleComponent implements OnInit {
  private readonly _endOutboundScanGleService = inject(
    EndOutboundScanGleService,
  );
  private readonly commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);
  private dataUtils = inject(DataUtils);
  private dialog = inject(MatDialog);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  dataSource = new MatTableDataSource<EndOutboundScan>();
  maxDate: Date = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 1,
  );
  minDate: Date = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  tableData: unknown[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  departDate = this.createAdminTableColumn(ColumnIds.DEPART_DATE);
  movementData = this.createAdminTableColumn(ColumnIds.MOVEMENT);

  private createAdminTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  ngOnInit(): void {
    this.getStoppableMovements();
    this.subscribes();
    this.dataSource.filterPredicate = this.createFilter();
  }

  action(endOutboundScan: EndOutboundScan, index: number): void {
    this.dialog.open(ConfirmEndOfOutboundModalComponent, {
      width: '24.38rem',
      disableClose: true,
      autoFocus: false,
      data: { ...endOutboundScan, index },
    });
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.tableData as EndOutboundScan[],
      [this.movementData.formControl, this.departDate.formControl],
    );
  }

  deleteOutboundScan(index: number): void {
    const tableData = this.dataSource.data;
    tableData.splice(index, 1);
    this.dataSource.data = [...tableData];
  }

  exportExcel(): void {
    const filteredData = this.dataSource.filteredData.map((item) => {
      const { movement, departDate } = item;
      return { movement, departDate };
    });
    this.commonUtils.exportExcel(
      Object.values(ExportColumnText),
      EXCEL_FILE_NAME,
      filteredData,
    );
  }

  resetState(): void {
    this.tableData = [];
    this.clearAllFilters();
    this.getStoppableMovements();
  }

  search(): void {
    this.commonUtils.searchFilter(
      [this.movementData, this.departDate],
      this.dataSource,
    );
  }

  subscribes(): void {
    this.dataUtils.endOutboundScan$
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((resp) => {
        if (resp) {
          this.deleteOutboundScan(resp.index);
        }
      });

    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.resetState();
        }),
      )
      .subscribe();
  }

  get isFilterEnabled(): any {
    return (
      this.movementData.formControl.value !== '' ||
      this.departDate.formControl.value !== ''
    );
  }

  private getStoppableMovements(): void {
    this._endOutboundScanGleService
      .getStoppableMovements()
      .pipe(
        take(1),
        map((movementsResponse) => {
          const mvmts = movementsResponse?.response?.mvmts || [];
          if (mvmts.length) {
            this.tableData = mvmts.map((movement) => {
              return {
                movement: movement.mvmtNumber,
                ...movement,
                departDate: formatDate(
                  movement.departDate,
                  'MMM dd, yyyy',
                  'en-US',
                ),
              };
            });
            this.dataSource.data = this.tableData as EndOutboundScan[];
            return;
          }

          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
      )
      .subscribe();
  }

  private createFilter(): (data: EndOutboundScan, filter: string) => boolean {
    return (data: EndOutboundScan, filter: string) => {
      const filters = JSON.parse(filter);

      return Object.keys(filters).every((filterKey) => {
        //Allows opening of row if filters are applied already
        if (filters[filterKey] === '') {
          return true;
        }
        return this.filterByColumn(filterKey, data, filters);
      });
    };
  }

  private filterByColumn(
    filterKey: string,
    data: EndOutboundScan,
    filters: EndOutboundScan,
  ) {
    switch (filterKey) {
      case ColumnIds.DEPART_DATE:
        if (filters.departDate !== '') {
          const filteredStartDate = new Date(filters.departDate);
          const dataDate = new Date(data.departDate);
          if (dataDate.getTime() === filteredStartDate.getTime()) {
            return true;
          }
        }
        return false;
      default:
        return this.setDefaults(filters, data, filterKey);
    }
  }

  private setDefaults(
    filters: EndOutboundScan,
    data: EndOutboundScan,
    filterKey: string,
  ) {
    const value = filters[filterKey as keyof EndOutboundScan];
    const rowValue = data[filterKey as keyof EndOutboundScan];
    const searchData = rowValue?.toString().toLowerCase() || '';
    const searchValue = value?.toString().toLowerCase();
    return searchData.includes(searchValue);
  }
}
