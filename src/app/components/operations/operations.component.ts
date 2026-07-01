import { DatePipe, formatDate } from '@angular/common';
import type { AfterViewInit, OnInit } from '@angular/core';
import {
  Component,
  DestroyRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, MatSortHeader } from '@angular/material/sort';
import type { MatTableDataSource } from '@angular/material/table';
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
} from '@angular/material/table';
import type { Items } from '@common-models/items.model';
import type { SortType, TableColumn } from '@common-models/table-column.model';
import { OperationTypes } from '@enums/operation-types.enum';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonIcon, IonRow } from '@ionic/angular/standalone';
import { CurrentLocation } from '@models/admin/location-admin.model';
import type { Operations } from '@models/admin/operations.model';
import type {
  ArriveLoad,
  ManualLoad,
} from '@models/arrive-depart/arrive.model';
import { DepartLoadRequest } from '@models/arrive-depart/depart.model';
import { LocationService } from '@services/admin/location/location.service';
import { DepartService } from '@services/operations/depart/depart.service';
import { CommonUtils } from '@utils/common/common.utils';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import { BehaviorSubject, filter, map, take } from 'rxjs';
import { KeyEntryModalComponent } from 'src/app/components/operations/key-entry-modal/key-entry-modal.component';
import { BANNER_TYPE } from '../banner/banner.constants';
import { FormDatePickerComponent } from '../shared/form/form-date-picker/form-date-picker.component';
import { NoResultsFoundComponent } from '../shared/no-results-found/no-results-found.component';
import { NO_RESULTS } from '../shared/shared-constants';
import { TableHeaderDropdownComponent } from '../shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { TableHeaderComponent } from '../shared/table/components/table-header/table-header.component';
import { TablePaginationComponent } from '../shared/table/components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '../shared/table/components/table-search-component/table-search.component';
import { ArrivePopupComponent } from './arrive/arrive-popup/arrive-popup.component';
import { DepartPopupComponent } from './depart/depart-popup/depart-popup.component';
import {
  COLUMN_TEXT,
  DESTINATION_SORT_OPTIONS,
  EXCEL_ARRIVE_FILE_NAME,
  EXCEL_DEPART_FILE_NAME,
  OPERATIONS_CONSTANTS,
  OperationsColumnIds,
  SERVICE_LEVEL_OPTIONS,
  TYPE_CONSTANTS,
  ULD_TYPE_OPTIONS,
} from './operations.constants';

@Component({
  selector: 'app-operations',
  templateUrl: './operations.component.html',
  styleUrls: ['./operations.component.scss'],
  imports: [
    DatePipe,
    FormDatePickerComponent,
    IonButton,
    IonIcon,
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
    MatSort,
    MatSortHeader,
    MatTable,
    NoResultsFoundComponent,
    TableHeaderComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class OperationsComponent implements OnInit, AfterViewInit {
  private readonly _departService = inject(DepartService);
  private readonly _tableFilterUtilsService = inject(TableFilterUtilsService);
  private readonly dialog = inject(MatDialog);
  readonly commonUtils = inject(CommonUtils);

  readonly dataSource = input.required<MatTableDataSource<Operations>>();
  readonly operationType = input.required<string>();

  readonly arriveLoad = output<ArriveLoad>();
  readonly emitDepartLoad = output<void>();
  readonly newKeyEntry = output<ManualLoad>();

  readonly sort = viewChild.required(MatSort);

  readonly COLUMN_TEXT = COLUMN_TEXT;
  readonly CONSTANTS = { ...OPERATIONS_CONSTANTS, ...TYPE_CONSTANTS };
  readonly NO_RESULTS = NO_RESULTS;
  readonly OPERATION_TYPES = OperationTypes;
  readonly SPECIAL_CHARS = SpecialCharacters;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  dropdownOpen = [false, false, false];
  isDateSorted = false;
  currLocation!: CurrentLocation;
  maxDate: Date = new Date();
  minDate: Date = new Date(
    this.maxDate.getFullYear(),
    this.maxDate.getMonth(),
    this.maxDate.getDate() - 3,
  );
  private locationService = inject(LocationService);
  private destroy = inject(DestroyRef);

  readonly destinationSort = structuredClone(DESTINATION_SORT_OPTIONS);
  readonly displayedColumns = Object.values(OperationsColumnIds);
  readonly serviceLevel = structuredClone(SERVICE_LEVEL_OPTIONS);
  readonly uldType = structuredClone(ULD_TYPE_OPTIONS);
  dateData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.DATE,
  );
  destinationCcData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.DESTINATION_CC,
  );
  destinationSlicData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.DESTINATION_SLIC,
  );
  destinationSortData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.DESTINATION_SORT,
  );
  loadCreateDateData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.LOAD_CREATE_DATE,
  );
  serviceLevelData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.SERVICE_LEVEL,
  );
  uldNumberData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.ULD_NUMBER,
  );
  uldTypeData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.ULD_TYPE,
  );

  ngAfterViewInit(): void {
    this.dataSource().sort = this.sort();
    this.sort().disableClear = true;
  }

  onStatusChangeForDropdowns(
    $event: string | string[],
    field: TableColumn,
  ): void {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case OperationsColumnIds.ULD_TYPE:
        this.uldTypeData.formControl.setValue($event as string);
        break;
      case OperationsColumnIds.DESTINATION_SORT:
        this.destinationSortData.formControl.setValue($event);
        break;
      case OperationsColumnIds.SERVICE_LEVEL:
        this.serviceLevelData.formControl.setValue($event as string);
        break;
      default:
        break;
    }
    this.search();
  }

  ngOnInit(): void {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currLocation = val;
      });

    this.dataSource().filterPredicate =
      this._tableFilterUtilsService.createCustomFilter(
        '',
        '',
        [
          OperationsColumnIds.ULD_TYPE,
          OperationsColumnIds.DESTINATION_SORT,
          OperationsColumnIds.SERVICE_LEVEL,
        ],
        [OperationsColumnIds.LOAD_CREATE_DATE, OperationsColumnIds.DATE],
      );
  }

  addKeyEntry(): void {
    this.dialog
      .open(KeyEntryModalComponent, {
        width: '51.19rem',
        height: '37.88rem',
        disableClose: true,
        autoFocus: false,
        data: { operationType: this.operationType() },
      })
      .afterClosed()
      .subscribe((data) => {
        if (data) {
          this.newKeyEntry.emit(data);
        }
      });
  }

  clearAllFilters(): void {
    this.dropdownOpen = [false, false, false];
    this.commonUtils.clearAllFilters(
      this.dataSource(),
      this.dataSource().data,
      [
        this.uldNumberData.formControl,
        this.destinationCcData.formControl,
        this.destinationSlicData.formControl,
        this.loadCreateDateData.formControl,
        this.dateData.formControl,
      ],
      [this.uldTypeData, this.destinationSortData, this.serviceLevelData],
    );

    this.resetSelectDropdowns.next(true);
  }

  exportExcel(): void {
    const filteredData = this.dataSource().filteredData.map((item) => {
      return {
        loadCreateDate: item.loadCreateDate,
        destCC: item.destCC,
        destSLIC: item.destSLIC,
        destSort: item.destSort,
        serviceLevel: item.serviceLevel,
        uldNumber: item.uldNumber,
        uldType: item.uldType,
        arriveDate: item.arriveDate,
      };
    });

    if (this.operationType() === this.OPERATION_TYPES.ARRIVE) {
      this.commonUtils.exportExcel(
        Object.values(COLUMN_TEXT),
        EXCEL_ARRIVE_FILE_NAME,
        filteredData,
        [COLUMN_TEXT.DEPART_DATE.toLowerCase()],
      );
    } else {
      this.commonUtils.exportExcel(
        Object.values(COLUMN_TEXT),
        EXCEL_DEPART_FILE_NAME,
        filteredData,
        [COLUMN_TEXT.ARRIVE_DATE.toLowerCase()],
      );
    }
  }

  onSortChange(field: keyof Operations): void {
    this.isDateSorted = !this.isDateSorted;
    const sortType = this.isDateSorted ? 'asc' : 'desc';
    this.sortDataSource(field, sortType);
  }

  openArrivePopup(arrive: Operations): void {
    this.dialog
      .open(ArrivePopupComponent, {
        width: '22.75rem',
        height: '18.94rem',
        autoFocus: false,
      })
      .afterClosed()
      .subscribe((data) => {
        arrive.date = data.arriveTime.toString();
        const updatedData = {
          ...arrive,
          arriveTime: data.arriveTime,
        } as unknown as ArriveLoad;
        this.arriveLoad.emit(updatedData);
      });
  }

  openDepartPopup(depart: Operations): void {
    this.dialog
      .open(DepartPopupComponent, {
        width: '22.75rem',
        height: '17.94rem',
        autoFocus: false,
        disableClose: true,
      })
      .afterClosed()
      .subscribe((data) => {
        this.departLoad(depart, data);
      });
  }

  search(): void {
    this.commonUtils.searchFilter(
      [
        this.uldNumberData,
        this.destinationCcData,
        this.destinationSlicData,
        this.loadCreateDateData,
        this.dateData,
      ],
      this.dataSource(),
      [this.uldTypeData, this.destinationSortData, this.serviceLevelData],
    );
  }

  sortDataSource(field: keyof Operations, direction: SortType): any {
    this.dataSource().data.sort((a, b) => {
      const firstField = a[field];
      const secondField = b[field];

      const compareValues = (value1: string, value2: string): number => {
        if (value1 > value2) {
          return direction === 'asc' ? 1 : -1;
        } else if (value1 < value2) {
          return direction === 'asc' ? -1 : 1;
        } else {
          return 0;
        }
      };

      if (
        firstField != null &&
        secondField != null &&
        typeof firstField === 'string' &&
        typeof secondField === 'string'
      ) {
        return compareValues(firstField, secondField);
      } else {
        if (direction === 'asc') {
          return firstField != null ? 1 : secondField != null ? -1 : 0;
        } else {
          return firstField != null ? -1 : secondField != null ? 1 : 0;
        }
      }
    });

    this.dataSource()._updateChangeSubscription();
  }

  get isFilterEnabled(): any {
    return (
      this.uldNumberData.formControl.value !== '' ||
      this.loadCreateDateData.formControl.value !== '' ||
      this.destinationCcData.formControl.value !== '' ||
      this.destinationSlicData.formControl.value !== '' ||
      this.dateData.formControl.value !== '' ||
      this.uldTypeData.ids.length > 0 ||
      this.destinationSortData.ids.length > 0 ||
      this.serviceLevelData.ids.length > 0
    );
  }

  private departLoad(depart: Operations, data: any): void {
    const request: DepartLoadRequest = {
      id: depart.id ?? 0,
      uldNumber: depart.uldNumber ?? '',
      uldType: depart.uldType ?? '',
      loadCreateDate: formatDate(depart.loadCreateDate, 'yyyy-MM-dd', 'en-US'),
      destCC: depart.destCC,
      destSLIC: depart.destSLIC,
      destSort: depart.destSort,
      serviceLevel: depart.serviceLevel,
      departTime: data.departTime.split(':').join(''),
      departDate: formatDate(data.departDate, 'yyyy-MM-dd', 'en-US'),
    };

    this._departService
      .departLoads(request)
      .pipe(
        take(1),
        filter((result) => !!result && result.code === 200),
        map(() => {
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          this.emitDepartLoad.emit();
        }),
      )
      .subscribe();
  }
}
