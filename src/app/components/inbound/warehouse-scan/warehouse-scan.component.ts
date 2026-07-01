import { formatDate } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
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
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { CurrentLocation } from '@models/admin/location-admin.model';
import { UserAdmin } from '@models/admin/user-admin.model';
import { Items } from '@models/common/items.model';
import { TableColumn } from '@models/common/table-column.model';
import { FileUploadResponse } from '@models/file-upload-results.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { WarehouseScanService } from '@services/inbound/warehouse-scan/warehouse-scan.service';
import { FileUploadResultsComponent } from '@shared/file-upload-results/file-upload-results.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { Intercept } from '@shared/intercept';
import {
  FileParseType,
  FileReturn,
} from '@shared/modal/file-upload/file-upload.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS, VALIDATION_MESSAGE } from '@shared/shared-constants';
import { AddNewScanComponent } from '@shared/table/components/add-new-scan/add-new-scan.component';
import { TableHeaderDropdownComponent } from '@shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '@shared/table/components/table-search-component/table-search.component';
import { TableTrackingNumberCellComponent } from '@shared/table/components/table-tracking-number-cell/table-tracking-number-cell.component';
import { commaSeperateTrackingNumber } from '@shared/validators';
import { BehaviorSubject, filter, switchMap, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  ColumnIds,
  ColumnText,
  CONST,
  SORT_OPTION_LIST,
  WarehouseScan,
} from './warehouse-scan.constant';

@Component({
  selector: 'app-warehouse-scan',
  templateUrl: './warehouse-scan.component.html',
  styleUrls: ['./warehouse-scan.component.scss'],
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
export class WarehouseScanComponent extends Intercept implements OnInit {
  readonly _warehouseScanService = inject(WarehouseScanService);
  private readonly destroy = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private locationService = inject(LocationService);
  private userService = inject(UserService);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST, ...VALIDATION_MESSAGE };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SORT_OPTION_LIST = SORT_OPTION_LIST;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly FILE_TYPE = FileParseType;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly currentLocation = signal<CurrentLocation | undefined>(undefined);
  readonly currentUser = signal<UserAdmin | undefined>(undefined);

  fileResults: any;
  form!: FormGroup;
  currDate = new Date();
  dataSource = new MatTableDataSource<WarehouseScan>();
  dropdownOpen = [false];
  isFileUpload: boolean = false;
  sortCodeOption: Items[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  location = this.createTableColumn(ColumnIds.LOCATION);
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
    this.initializeForm();
    this.dataSource.filterPredicate = this.createFilter();
    this.search();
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

  private createFilter(): (data: WarehouseScan, filter: string) => boolean {
    return (data: WarehouseScan, filter: string) => {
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
    data: WarehouseScan,
    filters: WarehouseScan,
  ) {
    switch (filterKey) {
      case ColumnIds.SORT_DATE:
        if (filters.sortDate !== '') {
          const filteredStartDate = new Date(
            formatDate(filters.sortDate, 'yyyy-MM-dd', 'en-US'),
          );
          const dataDate = new Date(
            formatDate(data.sortDate, 'yyyy-MM-dd', 'en-US'),
          );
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
        const value = filters[filterKey as keyof WarehouseScan];
        const rowValue = data[filterKey as keyof WarehouseScan];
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
      [this.trackingNumberData, this.sortDate, this.location],
      this.dataSource,
      [this.sortCode],
    );
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(this.dataSource, this.dataSource.data, [
      this.trackingNumberData.formControl,
      this.sortDate.formControl,
      this.sortCode.formControl,
      this.location.formControl,
    ]);
    this.resetSelectDropdowns.next(true);
  }

  private initializeForm() {
    this.form = this.fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: ['', Validators.required],
      trackingNumbers: ['', [Validators.required, commaSeperateTrackingNumber]],
      location: [null],
    });
  }

  get isFilterEnabled() {
    return (
      this.trackingNumberData.formControl.value !== '' ||
      this.sortDate.formControl.value !== '' ||
      this.sortCode.formControl.value !== '' ||
      this.location.formControl.value !== ''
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

    if (intercept.length > 0) {
      this.commonUtils.updateInterceptError(
        intercept
          .map((val) => val.trackingNumber)
          .slice(0, 4)
          .toString(),
      );
    } else {
      this.upload(fileData);
    }
  }

  private upload(fileData: FileReturn) {
    if (this.isFileUpload) {
      this.fileUpload(fileData);
    } else {
      this.manualUpload(fileData);
    }
  }

  private manualUpload(_fileData: FileReturn) {
    const request = {
      warehousescans: {
        sortCode: this.form.get('sortCode')?.value,
        sortDate: formatDate(
          this.form.get('sortDate')?.value,
          'yyyy-MM-dd',
          'en-US',
        ),
        locations: [this.form.get('location')?.value],
        trackingNumbers: [this.form.get('trackingNumbers')?.value],
        fromFileUpload: this.isFileUpload,
      },
    };

    this._warehouseScanService
      .addWarehouseScan(request)
      .pipe(take(1))
      .subscribe((val: FileUploadResponse) => {
        if (!!val.response.whseScans) {
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);

          const tableData = this.dataSource.data;
          this.dataSource.data = [
            ...(val?.response?.whseScans as unknown as WarehouseScan[]),
            ...tableData,
          ];

          this.initializeForm();
        }
      });
  }

  private fileUpload(fileData: FileReturn) {
    const apis$ = fileData.returnData.map((record) => {
      const request = {
        warehousescans: {
          sortCode: this.form.get('sortCode')?.value,
          sortDate: formatDate(
            this.form.get('sortDate')?.value,
            'yyyy-MM-dd',
            'en-US',
          ),
          locations: record.map((val) => val.location ?? ''),
          trackingNumbers: record.map((val) => val.trackingNumber),
          fromFileUpload: this.isFileUpload,
        },
      };

      return {
        numbers: record.map((val) => val.trackingNumber),
        call$: this._warehouseScanService.addWarehouseScan(request),
      };
    });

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
  }
}
