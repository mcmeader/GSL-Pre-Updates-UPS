import { formatDate } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Items } from '@common-models/items.model';
import { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import {
  InputChangeEventDetail,
  IonCol,
  IonGrid,
  IonRow,
} from '@ionic/angular/standalone';
import { CurrentLocation } from '@models/admin/location-admin.model';
import { UserAdmin } from '@models/admin/user-admin.model';
import { InterceptSummary } from '@models/position-operations/intercepts.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { InterceptsService } from '@services/position-operations/intercepts-service/intercepts-service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FileUploadComponent } from '@shared/modal/file-upload/file-upload.component';
import { FileReturn } from '@shared/modal/file-upload/file-upload.constants';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { FileUploadButtonComponent } from '@shared/table/components/add-new-scan/file-upload-button/file-upload-button.component';
import { TableSearchComponent } from '@shared/table/components/table-search-component/table-search.component';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { ExcelIconComponent } from '@table-components/table-header/excel-icon/excel-icon.component';
import { FilterIconComponent } from '@table-components/table-header/filter-icon/filter-icon.component';
import { NewItemIconComponent } from '@table-components/table-header/new-item-icon/new-item-icon.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import {
  NgxMatTimepickerComponent,
  NgxMatTimepickerDirective,
  NgxMatTimepickerModule,
} from 'ngx-mat-timepicker';
import { BehaviorSubject, catchError, map, of, switchMap } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { AddNewLocalInterceptModalComponent } from './add-new-local-intercept-modal/add-new-local-intercept-modal.component';
import { InterceptSummaryExpandedRowComponent } from './intercept-summary-expanded-row/intercept-summary-expanded-row.component';
import {
  ColumnIds,
  ColumnText,
  CONST,
  EXCEL_FILE_NAME,
  INTERCEPT_TYPE_OPTIONS,
  STATUS_OPTIONS,
} from './intercept-summary.constant';

@Component({
  selector: 'app-intercept-summary',
  templateUrl: './intercept-summary.component.html',
  styleUrls: ['./intercept-summary.component.scss'],
  imports: [
    IonCol,
    IonRow,
    TablePaginationComponent,
    NoResultsFoundComponent,
    InterceptSummaryExpandedRowComponent,
    IonGrid,
    FormDatePickerComponent,
    TableHeaderDropdownComponent,
    TableSearchComponent,
    FilterIconComponent,
    ExcelIconComponent,
    NewItemIconComponent,
    FileUploadButtonComponent,
    MatTableModule,
    NgxMatTimepickerComponent,
    NgxMatTimepickerDirective,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    NgxMatTimepickerModule,
  ],
})
export class InterceptSummaryComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly interceptService = inject(InterceptsService);
  private readonly userService = inject(UserService);
  private readonly locationService = inject(LocationService);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = CONST;
  readonly INTERCEPT_TYPE_OPTIONS = INTERCEPT_TYPE_OPTIONS;
  readonly NO_RESULTS = NO_RESULTS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  expandedElement!: null;
  currDate = new Date();
  dataSource = new MatTableDataSource<InterceptSummary>();
  dropdownOpen = [false, false, false];
  currLocation!: CurrentLocation;
  originalData = new MatTableDataSource<InterceptSummary>();
  reasonTypeOption: Items[] = [];
  currUser!: UserAdmin;

  readonly displayedColumns = Object.values(ColumnIds);
  dateData = this.createTableColumn(ColumnIds.DATE);
  interceptTypeData = this.createTableColumn(ColumnIds.INTERCEPT_TYPE);
  reasonData = this.createTableColumn(ColumnIds.REASON);
  statusData = this.createTableColumn(ColumnIds.STATUS);
  timeData = this.createTableColumn(ColumnIds.TIME);
  trackingNumberData = this.createTableColumn(ColumnIds.TRACKING_NUMBER);

  time: string = '';

  ngOnInit(): void {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currLocation = val;
        this.updateInterceptsTable();
      });

    this.userService
      .getCurrentUser$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currUser = val;
      });
  }

  updateInterceptsTable() {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        switchMap(() => {
          this.resetState();
          this.dataSource.filterPredicate = this.createFilter();
          this.dataSource.data.forEach((item) => {
            const isReasonTypeAdded = this.reasonTypeOption.find(
              (i) => i.id === item.reason,
            );
            if (!isReasonTypeAdded) {
              this.reasonTypeOption.push({
                id: item.reason,
                selected: true,
              });
            }
          });
          return this.subscribeToInterceptService();
        }),
      )
      .subscribe();
  }

  resetState() {
    this.dataSource.data = [];
    this.clearAllFilters();
  }

  subscribeToInterceptService() {
    return this.interceptService.getIntercepts().pipe(
      takeUntilDestroyed(this.destroy),
      map((data) => {
        this.dataSource.data = data?.response.intercepts.map((val) => {
          const formattedDate = this.commonUtils.createLocalDate(
            val.time,
            val.date,
            this.currLocation.location?.locationDetails.timeZone ?? '',
          );
          return {
            ...val,
            time: formatDate(formattedDate, 'HH:mm', 'en-US'),
            date: formatDate(formattedDate, 'MMM d, yyyy', 'en-US'),
          };
        });
        this.originalData.data = data?.response.intercepts;
      }),
    );
  }

  private createFilter(): (data: InterceptSummary, filter: string) => boolean {
    return (data: InterceptSummary, filter: string) => {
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
    data: InterceptSummary,
    filters: InterceptSummary,
  ) {
    switch (filterKey) {
      case ColumnIds.DATE: {
        if (filters.date !== '') {
          const filteredStartDate = new Date(filters.date);
          const dataDate = new Date(data.date);
          if (dataDate.getTime() === filteredStartDate.getTime()) {
            return true;
          }
        }
        return false;
      }
      case ColumnIds.TIME: {
        return data.time.includes(filters.time);
      }
      case ColumnIds.INTERCEPT_TYPE:
      case ColumnIds.STATUS:
      case ColumnIds.REASON: {
        const value = filters[filterKey];

        const rowValue = data[filterKey];
        const searchData = rowValue?.toString().toLowerCase() || '';
        const searchValue = value?.toString().toLowerCase();
        if (searchValue) {
          return searchValue.includes(searchData);
        }
        return searchData.includes(searchValue);
      }
      default:
        return this.setDefaults(filters, data, filterKey);
    }
  }

  private setDefaults(
    filters: InterceptSummary,
    data: InterceptSummary,
    filterKey: string,
  ) {
    const value = filters[filterKey as keyof InterceptSummary];
    const rowValue = data[filterKey as keyof InterceptSummary];
    const searchData = rowValue?.toString().toLowerCase() ?? '';
    const searchValue = value?.toString().toLowerCase() ?? '';
    return searchData.includes(searchValue);
  }

  fileUpload() {
    this.dialog
      .open(FileUploadComponent, {
        data: { trackingNumber: true },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((fileContents: FileReturn) => {
        const vals$ = fileContents.returnData.map((val) => {
          return {
            numbers: val.map((val) => val.trackingNumber),
            call$: this.interceptService
              .uploadIntercept(val.map((val) => val.trackingNumber))
              .pipe(takeUntilDestroyed(this.destroy)),
          };
        });

        this.commonUtils
          .runFileUploadCallsInChunks(
            vals$,
            this.commonUtils.generateUploadString(
              new Date(),
              this.currLocation.location?.locationDetails.code ?? '',
              this.currUser.loginId,
            ),
            fileContents.fileName,
            fileContents.fileSize,
          )
          .subscribe((val) => {
            if (!!val) {
              this.commonUtils.updateBannerType(
                BANNER_TYPE.RESULTS_FROM_UPLOAD,
                null,
                this.commonUtils.fileUploadResponse(),
              );

              this.subscribeToInterceptService().subscribe();
            }
          });
      });
  }

  onStatusChangeForDropdowns(
    $event: string | string[] | CustomEvent<InputChangeEventDetail>,
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case ColumnIds.STATUS:
        this.statusData.formControl.setValue($event);
        break;
      case ColumnIds.INTERCEPT_TYPE:
        this.interceptTypeData.formControl.setValue($event);
        break;
      case ColumnIds.REASON:
        this.reasonData.formControl.setValue($event);
        break;
      default:
        break;
    }
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [this.trackingNumberData, this.timeData, this.dateData],
      this.dataSource,
      [this.statusData, this.interceptTypeData, this.reasonData],
    );
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.originalData.data,
      [
        this.trackingNumberData.formControl,
        this.timeData.formControl,
        this.dateData.formControl,
      ],
      [this.statusData, this.interceptTypeData, this.reasonData],
    );
    this.resetSelectDropdowns.next(true);
  }

  get isFilterEnabled() {
    return (
      this.trackingNumberData.formControl.value !== '' ||
      this.timeData.formControl.value !== '' ||
      this.dateData.formControl.value !== '' ||
      this.statusData.ids.length > 0 ||
      this.interceptTypeData.ids.length > 0 ||
      this.reasonData.ids.length > 0
    );
  }

  exportExcel(): void {
    const filteredData = this.dataSource.filteredData.map((item) => {
      const { trackingNumber, status, interceptType, time, date, reason } =
        item;
      return { trackingNumber, status, interceptType, time, date, reason };
    });

    this.commonUtils.exportExcel(
      Object.values(ColumnText),
      EXCEL_FILE_NAME,
      filteredData,
    );
  }

  newLocalIntercept() {
    this.dialog
      .open(AddNewLocalInterceptModalComponent, {
        minWidth: '24.13rem',
        disableClose: true,
        autoFocus: false,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.trackingNumber) {
          this.addNewRecord(resp?.trackingNumber);
        }
      });
  }

  addNewRecord(trackingNumber: string) {
    const interceptSummary = { trackingNumber };

    this.interceptService
      .addLocalIntercept(interceptSummary)
      .pipe(
        takeUntilDestroyed(this.destroy),
        switchMap((result) => {
          if (result.code === 200) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
            return this.subscribeToInterceptService();
          } else {
            return of(null);
          }
        }),
        catchError((error) => {
          if (
            error.code === 400 &&
            error.message ===
              'Failed to add the local Intercept for given invalid tracking Number'
          ) {
            this.commonUtils.updateBannerType(
              BANNER_TYPE.INTERCEPT_INVALID_TRACKING_NUMBER,
            );
            return of(null);
          } else {
            return of(null);
          }
        }),
      )
      .subscribe();
  }

  openCancelInterceptModal(intercept: InterceptSummary) {
    this.commonPopupUtils
      .openWarningModal({
        header: CONST.WARNING_MODAL.HEADER,
        body: `${CONST.WARNING_MODAL.BODY} ${intercept.trackingNumber} ?`,
        confirmButtonText: CONST.WARNING_MODAL.RESPONSE_YES,
        rejectButtonText: CONST.WARNING_MODAL.RESPONSE_NO,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.cancelIntercept(intercept.trackingNumber);
        }
      });
  }

  cancelIntercept(trackingNumber: string) {
    const interceptSummary = { trackingNumber };
    this.interceptService
      .cancelLocalIntercept(interceptSummary)
      .pipe(
        takeUntilDestroyed(this.destroy),
        switchMap((response) => {
          if (response.code === 200) {
            this.commonUtils.updateBannerType(
              BANNER_TYPE.INTERCEPT_SUCCESSFULLY_CANCELLED,
            );
            return this.subscribeToInterceptService();
          } else {
            return of();
          }
        }),
      )
      .subscribe();
  }

  private createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }
}
