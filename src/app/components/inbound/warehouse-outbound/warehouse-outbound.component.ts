import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, FormControl, Validators } from '@angular/forms';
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
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { CurrentLocation } from '@models/admin/location-admin.model';
import type { UserAdmin } from '@models/admin/user-admin.model';
import { FileUploadResponse } from '@models/file-upload-results.model';
import type { WarehouseOutbound } from '@models/inbound/warehouse-scan';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { WarehouseOutboundService } from '@services/inbound/warehouse-outbound/warehouse-outbound.service';
import { InterceptsService } from '@services/position-operations/intercepts-service/intercepts-service';
import { FileUploadResultsComponent } from '@shared/file-upload-results/file-upload-results.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { Intercept } from '@shared/intercept';
import {
  FileParseType,
  FileReturn,
} from '@shared/modal/file-upload/file-upload.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS, VALIDATION_MESSAGE } from '@shared/shared-constants';
import { AddNewScanComponent } from '@table-components/add-new-scan/add-new-scan.component';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { TableTrackingNumberCellComponent } from '@table-components/table-tracking-number-cell/table-tracking-number-cell.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import type { Observable } from 'rxjs';
import { BehaviorSubject, filter, switchMap, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  ColumnText,
  SORT_OPTION_LIST,
} from '../warehouse-scan/warehouse-scan.constant';
import { ColumnIds, CONST } from './warehouse-outbound.constant';

@Component({
  selector: 'app-warehouse-outbound',
  templateUrl: './warehouse-outbound.component.html',
  styleUrls: ['./warehouse-outbound.component.scss'],
  imports: [
    AddNewScanComponent,
    FileUploadResultsComponent,
    FormDatePickerComponent,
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
    TableHeaderDropdownComponent,
    TableSearchComponent,
    TableTrackingNumberCellComponent,
  ],
})
export class WarehouseOutboundComponent extends Intercept implements OnInit {
  readonly _commonUtils = inject(CommonUtils);
  readonly _dialog = inject(MatDialog);
  readonly _interceptService = inject(InterceptsService);
  readonly _warehouseOutboundService = inject(WarehouseOutboundService);
  private readonly destroy = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly locationService = inject(LocationService);
  private readonly userService = inject(UserService);
  commonUtils = inject(CommonUtils);
  commonPopupUtils = inject(CommonPopupUtils);
  readonly FILE_TYPE = FileParseType;

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST, ...VALIDATION_MESSAGE };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SORT_OPTION_LIST = SORT_OPTION_LIST;
  readonly SPECIAL_CHARS = SpecialCharacters;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly currentLocation = signal<CurrentLocation | undefined>(undefined);
  readonly currentUser = signal<UserAdmin | undefined>(undefined);

  form!: FormGroup;
  currDate = new Date();
  dataSource = new MatTableDataSource<WarehouseOutbound>();
  dropdownOpen = [false];
  isFileUpload: boolean = false;
  sortCodeOption: Items[] = [];
  warehouseScan: WarehouseOutbound[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  sortCode = this.createTableColumn(ColumnIds.SORT_CODE);
  sortDate = this.createTableColumn(ColumnIds.SORT_DATE);
  trackingNumberData = this.createTableColumn(ColumnIds.TRACKING_NUMBER);

  createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  constructor() {
    super();
  }

  ngOnInit(): void {
    this.form = this.fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: [null, Validators.required],
      trackingNumbers: ['', [Validators.required]],
    });

    this.dataSource.filterPredicate = this.createFilter();
    this.getCurrentUser();
    this.getCurrentLocation();
  }

  getCurrentUser() {
    this.userService
      .getCurrentUser$()
      .pipe(
        filter((user) => !!user),
        takeUntilDestroyed(this.destroy),
        switchMap((_user) => {
          this.currentUser.set(_user);
          return this.getIntercepts();
        }),
      )
      .subscribe();
  }

  getCurrentLocation() {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currentLocation.set(val);
        this.resetState();
      });
  }

  resetState() {
    this.dataSource.data = [];
    this.sortCodeOption = [];
    this.form.reset({
      sortDate: new Date(),
    });
  }

  setCodeOption() {
    this.dataSource.data.forEach((item) => {
      const isReasonTypeAdded = this.sortCodeOption.find(
        (i) => i.id === item.sortCode,
      );
      if (!isReasonTypeAdded) {
        this.sortCodeOption.push({
          id: item.sortCode,
          selected: true,
        });
      }
    });
  }

  private createFilter(): (data: WarehouseOutbound, filter: string) => boolean {
    return (data: WarehouseOutbound, filter: string) => {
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
    data: WarehouseOutbound,
    filters: WarehouseOutbound,
  ) {
    switch (filterKey) {
      case ColumnIds.SORT_DATE:
        if (filters.sortDate !== '') {
          const filteredStartDate = new Date(filters.sortDate);
          const dataDate = new Date(data.sortDate);
          if (dataDate.getTime() === filteredStartDate.getTime()) {
            return true;
          }
        }
        return false;
      case ColumnIds.SORT_CODE: {
        const value = filters[filterKey];
        const rowValue = data[filterKey];
        const searchData = rowValue?.toString().toLowerCase() || '';
        const searchValue = value?.toString().toLowerCase();
        if (searchValue) {
          return searchValue.includes(searchData);
        }
        return searchData.includes(searchValue);
      }
      default: {
        const value = filters[filterKey as keyof WarehouseOutbound];
        const rowValue = data[filterKey as keyof WarehouseOutbound];
        const searchData = rowValue?.toString().toLowerCase() || '';
        const searchValue = value?.toString().toLowerCase();
        return searchData.includes(searchValue);
      }
    }
  }

  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.SORT_CODE) {
      this.sortCode.formControl.setValue($event);
    }
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [this.trackingNumberData, this.sortDate],
      this.dataSource,
      [this.sortCode],
    );
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(this.dataSource, this.warehouseScan, [
      this.trackingNumberData.formControl,
      this.sortDate.formControl,
      this.sortCode.formControl,
    ]);
    this.resetSelectDropdowns.next(true);
  }

  get isFilterEnabled() {
    return (
      this.trackingNumberData.formControl.value !== '' ||
      this.sortDate.formControl.value !== '' ||
      this.sortCode.formControl.value !== ''
    );
  }

  submit(fileData: FileReturn, isFileUpload: boolean) {
    this.isFileUpload = isFileUpload;

    const trackingNumber = fileData.returnData
      .flatMap((val) => val)
      .map((val) => val.trackingNumber);

    const intercept = this.intercepts().filter((item) =>
      trackingNumber.includes(item.trackingNumber),
    );

    const apis$ = fileData.returnData?.map((record) => {
      const request = {
        sortCode: this.form.get('sortCode')?.value,
        sortDate: formatDate(
          this.form.get('sortDate')?.value,
          'yyyy-MM-dd',
          'en-US',
        ),
        trackingNumbers: record.map((val) => val.trackingNumber),
        fromFileUpload: this.isFileUpload,
      };
      return {
        numbers: record.map((val) => val.trackingNumber),
        call$: this._warehouseOutboundService.outboundScan(request),
      };
    });

    if (intercept.length > 0) {
      this.commonUtils.updateInterceptError(
        intercept
          .map((val) => val.trackingNumber)
          .slice(0, 4)
          .toString(),
      );
    } else {
      this.upload(apis$, fileData);
    }
  }

  private upload(
    apis$: {
      numbers: string[];
      call$: Observable<FileUploadResponse>;
    }[],
    fileData: FileReturn,
  ) {
    if (this.isFileUpload) {
      this.commonUtils
        .runFileUploadCallsInChunks(
          apis$,
          this.commonUtils.generateUploadString(
            new Date(),
            this.currentLocation()?.location?.locationDetails.code || '',
            this.currentUser()?.loginId || '',
          ),
          fileData.fileName,
          fileData.fileSize,
        )
        .subscribe((succeeded) => {
          if (succeeded) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          }
        });
    } else {
      apis$[0]?.call$.pipe(take(1)).subscribe((val) => {
        if (!!val?.response?.whseScans) {
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          this.warehouseScan = [
            ...this.warehouseScan,
            ...((val.response?.whseScans as WarehouseOutbound[]) || []),
          ];
          const tableData = this.dataSource.data;
          this.dataSource.data = [...this.warehouseScan, ...tableData];
        }
      });
    }
  }
}
