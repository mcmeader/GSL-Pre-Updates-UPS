import { formatDate } from '@angular/common';
import {
  AfterViewInit,
  Component,
  DestroyRef,
  Input,
  OnInit,
  ViewChild,
  inject,
  output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { isString } from 'lodash';
import { BehaviorSubject, filter, map, take } from 'rxjs';
import { OperationTypes } from 'src/app/core/enums/operation-types.enum';
import { CurrentLocation } from 'src/app/core/models/admin/location-admin.model';
import { Operations } from 'src/app/core/models/admin/operations.model';
import {
  ArriveLoad,
  ManualLoad,
} from 'src/app/core/models/arrive-depart/arrive.model';
import { DepartLoadRequest } from 'src/app/core/models/arrive-depart/depart.model';
import { Items } from 'src/app/core/models/common/items.model';
import {
  SortType,
  TableColumn,
} from 'src/app/core/models/common/table-column.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { DepartService } from 'src/app/core/services/operations/depart/depart.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TableFilterUtilsService } from 'src/app/core/utils/table-filter/table-filter-utils.service';
import { BANNER_TYPE } from '../banner/banner.constants';
import { KeyEntryModalComponent } from '../shared/modal/key-entry-modal/key-entry-modal.component';
import { IMAGE_SRC, NO_RESULTS } from '../shared/shared-constants';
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
  standalone: false,
})
export class OperationsComponent implements OnInit, AfterViewInit {
  private readonly _tableFilterUtilsService = inject(TableFilterUtilsService);
  private readonly _departService = inject(DepartService);
  readonly commonUtils = inject(CommonUtils);

  @ViewChild(MatSort, { static: false }) sort!: MatSort;

  @Input()
  dataSource!: MatTableDataSource<Operations>;

  @Input()
  operationType!: string;
  readonly newKeyEntry = output<ManualLoad>();
  readonly emitDepartLoad = output<void>();
  readonly arriveLoad = output<ArriveLoad>();

  readonly displayedColumns = Object.values(OperationsColumnIds);
  readonly CONSTANTS = { ...OPERATIONS_CONSTANTS, ...TYPE_CONSTANTS };
  readonly SRC = IMAGE_SRC;
  readonly NO_RESULTS = NO_RESULTS;
  readonly uldType = structuredClone(ULD_TYPE_OPTIONS);
  readonly destinationSort = structuredClone(DESTINATION_SORT_OPTIONS);
  readonly serviceLevel = structuredClone(SERVICE_LEVEL_OPTIONS);
  readonly COLUMN_TEXT = COLUMN_TEXT;
  readonly OPERATION_TYPES = OperationTypes;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);
  dropdownOpen = [false, false, false];
  currLocation!: CurrentLocation;

  constructor(
    private readonly dialog: MatDialog,
    private locationService: LocationService,
    private destroy: DestroyRef,
  ) {}

  uldNumberData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.ULD_NUMBER,
  );
  uldTypeData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.ULD_TYPE,
  );
  loadCreateDateData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.LOAD_CREATE_DATE,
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
  serviceLevelData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.SERVICE_LEVEL,
  );
  dateData: TableColumn = this.commonUtils.createTableColumn(
    OperationsColumnIds.DATE,
  );
  isDateSorted = false;
  maxDate: Date = new Date();
  minDate: Date = new Date(
    this.maxDate.getFullYear(),
    this.maxDate.getMonth(),
    this.maxDate.getDate() - 3,
  );
  /**
   *
   * Setting up filter for search fields
   * @memberof ArriveComponent
   */
  ngOnInit(): void {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currLocation = val;
      });
    this.dataSource.filterPredicate =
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

  /**
   *
   * Setting up sorting for all columns
   * @memberof ArriveComponent
   */
  ngAfterViewInit(): void {
    this.dataSource.sort = this.sort;
    this.sort.disableClear = true;
  }

  /**
   * Triggers when a dropdown option is checked/unchecked
   *
   * @param {*} $event
   * @param {TableColumn} field
   * @memberof ArriveComponent
   */
  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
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

  /**
   * Filtering through the search bar
   *
   * @memberof ArriveComponent
   */
  search(): void {
    this.commonUtils.searchFilter(
      [
        this.uldNumberData,
        this.destinationCcData,
        this.destinationSlicData,
        this.loadCreateDateData,
        this.dateData,
      ],
      this.dataSource,
      [this.uldTypeData, this.destinationSortData, this.serviceLevelData],
    );
  }
  /**
   * Clear all the filters if user has searched/filtered any column
   *
   * @memberof ArriveComponent
   */
  clearAllFilters() {
    this.dropdownOpen = [false, false, false];
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.dataSource.data,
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

  /**
   * Export the table in excel format
   *
   * @memberof ArriveComponent
   */
  exportExcel(): void {
    const filteredData = this.dataSource.filteredData.map((item) => {
      const { id, ULDNumber, ULDType, date, ...rest } = item;
      return rest;
    });

    this.operationType === this.OPERATION_TYPES.ARRIVE
      ? this.commonUtils.exportExcel(
          Object.values(COLUMN_TEXT),
          EXCEL_ARRIVE_FILE_NAME,
          filteredData,
          [COLUMN_TEXT.DEPART_DATE.toLowerCase()],
        )
      : this.commonUtils.exportExcel(
          Object.values(COLUMN_TEXT),
          EXCEL_DEPART_FILE_NAME,
          filteredData,
          [COLUMN_TEXT.ARRIVE_DATE.toLowerCase()],
        );
  }

  /**
   * Open Arrive Popup
   *
   * @param {Operations} arrive
   * @memberof OperationsComponent
   */
  openArrivePopup(arrive: Operations) {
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

  /**
   * Open Depart Popup
   *
   * @param {Operations} depart
   * @memberof OperationsComponent
   */
  openDepartPopup(depart: Operations) {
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
  /**
   * Add key entry for Depart or Arrive
   *
   * @memberof OperationsComponent
   */
  addKeyEntry(): void {
    this.dialog
      .open(KeyEntryModalComponent, {
        width: '51.19rem',
        height: '37.88rem',
        data: { operationType: this.operationType },
      })
      .afterClosed()
      .subscribe((data) => {
        if (data) {
          this.newKeyEntry.emit(data);
        }
      });
  }

  /**
   * Sorts the data source based on the specified field and direction.
   *
   * @param field - The field of ActiveCarryOverLoads to sort by.
   * @param direction - The direction of the sort ('asc' for ascending, 'desc' for descending).
   */
  sortDataSource(field: keyof Operations, direction: SortType) {
    this.dataSource.data.sort((a, b) => {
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
        isString(firstField) &&
        isString(secondField)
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

    this.dataSource._updateChangeSubscription();
  }

  onSortChange(field: keyof Operations) {
    this.isDateSorted = !this.isDateSorted;
    const sortType = this.isDateSorted ? 'asc' : 'desc';
    this.sortDataSource(field, sortType);
  }

  /**
   * Figure out if filter button is enabled
   * Should not be enabled if user has not filtered any column
   *
   * @readonly
   * @memberof ArriveComponent
   */
  get isFilterEnabled() {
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

  /**
   *depart load
   * @memberof DepartComponent
   */
  private departLoad(depart: Operations, data: any) {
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
