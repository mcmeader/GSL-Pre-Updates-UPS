import { formatDate } from '@angular/common';
import { Component, DestroyRef, OnInit, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { InputChangeEventDetail } from '@ionic/angular';
import {
  BehaviorSubject,
  catchError,
  finalize,
  map,
  of,
  switchMap,
} from 'rxjs';
import { CurrentLocation } from 'src/app/core/models/admin/location-admin.model';
import { UserAdmin } from 'src/app/core/models/admin/user-admin.model';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { InterceptSummary } from 'src/app/core/models/position-operations/intercepts.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { InterceptsService } from 'src/app/core/services/position-operations/intercepts-service/intercepts-service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { expandCollapse } from '../../shared/animations/animations';
import { FileUploadComponent } from '../../shared/file-upload/file-upload.component';
import { FileReturn } from '../../shared/file-upload/file-upload.constants';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import { IMAGE_SRC, NO_RESULTS } from '../../shared/shared-constants';
import { AddNewLocalInterceptModalComponent } from './add-new-local-intercept-modal/add-new-local-intercept-modal.component';
import {
  CONST,
  ColumnIds,
  ColumnText,
  EXCEL_FILE_NAME,
  INTERCEPT_TYPE_OPTIONS,
  STATUS_OPTIONS,
} from './intercept-summary.constant';

@Component({
  selector: 'app-intercept-summary',
  templateUrl: './intercept-summary.component.html',
  styleUrls: ['./intercept-summary.component.scss'],
  animations: [expandCollapse],
  standalone: false,
})
export class InterceptSummaryComponent implements OnInit {
  readonly destroy = inject(DestroyRef);
  private userService = inject(UserService);

  readonly CONST = CONST;
  readonly SRC = IMAGE_SRC;

  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMNTEXT = ColumnText;
  readonly NO_RESULTS = NO_RESULTS;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;
  readonly INTERCEPT_TYPE_OPTIONS = INTERCEPT_TYPE_OPTIONS;

  dataSource = new MatTableDataSource<InterceptSummary>();
  originalData = new MatTableDataSource<InterceptSummary>();
  // Create column search objects
  createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  // Create table columns
  trackingNumberData = this.createTableColumn(ColumnIds.TRACKING_NUMBER);
  statusData = this.createTableColumn(ColumnIds.STATUS);
  interceptTypeData = this.createTableColumn(ColumnIds.INTERCEPT_TYPE);
  timeData = this.createTableColumn(ColumnIds.TIME);
  dateData = this.createTableColumn(ColumnIds.DATE);
  reasonData = this.createTableColumn(ColumnIds.REASON);

  reasonTypeOption: Items[] = [];
  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  expandedElement!: null;
  dropdownOpen = [false, false, false];
  currLocation!: CurrentLocation;
  currUser!: UserAdmin;

  constructor(
    public commonUtils: CommonUtils,
    private readonly dialog: MatDialog,
    private readonly interceptService: InterceptsService,
    private readonly locationService: LocationService,
  ) {}

  /**
   * Setting up filter for seach fields
   *
   * @memberof InterceptSummaryComponent
   */
  ngOnInit(): void {
    this.commonUtils.updateLoadingModal(true);
    this.commonUtils.lockUpdateLoadingModal(true);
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

  /**
   * Refreshes the intercepts table and related state after user or data changes.
   *
   * Flow:
   *  1. Retrieves the current user via `userService.getCurrentUser$()`.
   *  2. Resets component state and sets up the table's filter predicate.
   *  3. Iterates through `dataSource.data` to ensure all reason types are added to `reasonTypeOption`.
   *  4. Subscribes to intercept service updates to reload table data.
   *
   * Side effects:
   *  - Resets internal state.
   *  - Updates filter predicate and reason type options.
   *  - Triggers subscription to intercept service for fresh data.
   *
   * @returns {void} No return value; sets up subscription for data refresh.
   */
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

  /**
   * Subscribes to intercept service to fetch intercepts based on the provided location code.
   *
   * This method performs the following steps:
   * 1. Fetches intercepts for the given location code.
   * 2. Updates the data source with the fetched intercepts.
   * 3. Unlocks and hides the loading modal once the operation is complete.
   *
   * @param {string} locationCode - The location code used to fetch intercepts.
   * @method subscribeToInterceptService
   * @returns {void}
   */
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
      finalize(() => {
        this.commonUtils.lockUpdateLoadingModal(false);
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   *
   * Create filter for table
   * @private
   * @return {*}  {(data: InterceptSummary, filter: string) => boolean}
   * @memberof InterceptSummaryComponent
   */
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

  /**
   * Filter column by column id
   *
   * @private
   * @param {string} filterKey
   * @param {*} data
   * @param {*} filters
   * @return {*}
   * @memberof InterceptSummaryComponent
   */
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

  /**
   * return default values
   *
   * @private
   * @param {string} filterKey
   * @param {*} data
   * @param {*} filters
   * @return {*}
   * @memberof OutboundScanTableComponent
   */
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

  /**
   * Opens the file upload dialog for tracking numbers and processes the selected file.
   *
   * Flow:
   *  1. Opens `FileUploadComponent` in a modal dialog with `trackingNumber` flag set to true.
   *  2. Disables closing the dialog without user action (`disableClose: true`).
   *  3. After the dialog closes, checks if a file was returned.
   *  4. If a file is provided, calls `uploadTrackingNumbers(file)` to parse and upload its contents.
   *
   * Side effects:
   *  - Displays a modal dialog.
   *  - Initiates file parsing and upload if a file is selected.
   *
   * @returns {void} No return value; sets up subscription for dialog close event.
   */

  fileUpload() {
    this.dialog
      .open(FileUploadComponent, {
        data: { trackingNumber: true },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((fileContents: FileReturn) => {
        this.commonUtils.updateLoadingModal(true);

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
            this.commonUtils.updateLoadingModal(false);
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

  /**
   * Triggers when a dropdown option is checked/unchecked
   *
   * @param {*} $event
   * @param {TableColumn} field
   * @memberof InterceptSummaryComponent
   */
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
      case ColumnIds.TIME:
        this.timeData.formControl.setValue(
          (
            ($event as CustomEvent<InputChangeEventDetail>)
              ?.target as HTMLInputElement
          )?.value,
        );
        break;
      default:
        break;
    }
    this.search();
  }

  /**
   * Filtering through the search bar
   *
   * @memberof InterceptSummaryComponent
   */
  search() {
    this.commonUtils.searchFilter(
      [this.trackingNumberData, this.timeData, this.dateData],
      this.dataSource,
      [this.statusData, this.interceptTypeData, this.reasonData],
    );
  }

  /**
   * Clear all the filters if user has searched/filtered any column
   *
   * @memberof InterceptSummaryComponent
   */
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

  /**
   * Figure out if filter button is enabled
   * Should not be enabled if user has not filtered any column
   *
   * @readonly
   * @memberof InterceptSummaryComponent
   */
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

  /**
   * Export table data in excel file format
   *
   * @memberof InterceptSummaryComponent
   */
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

  /**
   * open new Local Intercept modal
   *
   * @memberof InterceptSummaryComponent
   */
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

  /**
   * Add new record to table
   *
   * @param trackingNumber
   * @memberof InterceptSummaryComponent
   */
  addNewRecord(trackingNumber: string) {
    this.commonUtils.updateLoadingModal(true);
    this.commonUtils.lockUpdateLoadingModal(true);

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
    this.commonUtils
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

  /**
   * Cancels an intercept for the given tracking number.
   *
   * @param {string} trackingNumber - The tracking number for which the intercept should be cancelled.
   * @returns {void}
   */
  cancelIntercept(trackingNumber: string) {
    this.commonUtils.updateLoadingModal(true);
    this.commonUtils.lockUpdateLoadingModal(true);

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
}
