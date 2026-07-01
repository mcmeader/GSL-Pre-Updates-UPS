import { formatDate } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { MatSort } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { BehaviorSubject } from 'rxjs';
import { filter, map, take, tap } from 'rxjs/operators';
import { UserAdmin } from 'src/app/core/models/admin';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import {
  FilterTypes,
  InterceptSummary,
} from 'src/app/core/models/exceptions/intercepts.model';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { LocationValues } from '../../admin/route-admin/route-admin.enum';
import {
  EDIT_TEXT,
  IMAGE_SRC,
  STATUS_OPTIONS,
} from '../../shared/shared-constants';
import {
  ColumnIds,
  ColumnText,
  DateSelect,
  DEFAULT_STATUS,
  DISPLAY_TEXT,
  EXCEL_FILE_NAME,
  REASON_DROPDOWN,
  SEARCH_PLACEHOLDER,
  STATUS,
  TIME_PLACEHOLDERS,
  TYPE,
} from './intercepts.constants';

@Component({
  selector: 'app-intercepts',
  templateUrl: './intercepts.component.html',
  styleUrls: ['./intercepts.component.scss'],
  standalone: false,
})
export class InterceptsComponent implements OnInit {
  readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);
  public commonUtils = inject(CommonUtils);
  private readonly exceptionsService = inject(ExceptionsService);

  //Display Constants
  readonly CONSTANTS = DISPLAY_TEXT;
  readonly IDS = Object.values(ColumnIds);
  readonly COLUMNTEXT = ColumnText;
  readonly IMAGES = IMAGE_SRC;
  readonly SELECT_ALL_LABEL = STATUS_OPTIONS.ALL_SELECTED;
  readonly LOCATION_VALUES = LocationValues;
  readonly EDIT_TEXT = EDIT_TEXT;
  readonly SEARCH_TEXT = SEARCH_PLACEHOLDER;
  readonly TYPE = TYPE;
  readonly STATUS = STATUS;
  readonly COLUMN_IDS = ColumnIds;
  readonly TIME_PLACEHOLDERS = TIME_PLACEHOLDERS;
  readonly REASON_DROPDOWN = REASON_DROPDOWN;

  trackingNumData = this.commonUtils.createTableColumn(ColumnIds.TRACKING);
  timeData = this.commonUtils.createTableColumn(ColumnIds.TIME);
  routeData = this.commonUtils.createTableColumn(ColumnIds.ROUTE);
  typeData = this.commonUtils.createTableColumn(ColumnIds.TYPE_COLUMN, []);
  statusData = this.commonUtils.createTableColumn(ColumnIds.STATUS_COLUMN, [
    ...structuredClone(DEFAULT_STATUS),
  ]);
  reasonData = this.commonUtils.createTableColumn(ColumnIds.REASON, [
    ...structuredClone(REASON_DROPDOWN),
  ]);

  currentDate = new Date();
  fromDateData!: DateSelect;
  toDateData!: DateSelect;
  currentLocation!: string;
  defaultData!: InterceptSummary[];

  dropdownOpen = [false, false, false];

  dataSource = new MatTableDataSource<InterceptSummary>();

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  @ViewChild(MatSort) sort!: MatSort;

  /**
   * Initialize component and subscribe to user location changes
   */
  ngOnInit(): void {
    // subscribe to changes coming from top-nav dropdowns
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user): user is UserAdmin => !!user),
        tap((user) => {
          const prevLocation = this.currentLocation;
          this.currentLocation = user.location;
          if (prevLocation && prevLocation !== this.currentLocation) {
            this.resetSelectDropdowns.next(true);
            this.fromDateData.formControl.reset();
            this.toDateData.formControl.reset();
          }
          this.getSummary(null, null, true);
          this.resetDateRange();
        }),
      )
      .subscribe();
  }

  /**
   * Fetch intercept summary data for given date range
   * @param fromDate - Start date in MM/dd/yyyy format
   * @param toDate - End date in MM/dd/yyyy format
   * @param _firstTime - Flag to store default data
   */
  getSummary(
    fromDate?: string | null,
    toDate?: string | null,
    _firstTime = false,
  ) {
    const code = this.currentLocation;
    // if no date is provided use current date as default
    if (!fromDate || !toDate) {
      const todaysDate = new Date(Date.now());
      const minApiDate = new Date();
      const maxApiDate = new Date();
      minApiDate.setDate(todaysDate.getDate() - 7);
      maxApiDate.setDate(todaysDate.getDate() + 7);
      fromDate = formatDate(minApiDate, 'MM/dd/yyyy', 'en-US').toString();
      toDate = formatDate(todaysDate, 'MM/dd/yyyy', 'en-US').toString();
    }

    this.commonUtils.updateLoadingModal(true);

    if (code && code !== '') {
      this.exceptionsService
        .getInterceptSummary(code, 'ALL', 'ALL', fromDate, toDate, 'ALL')
        .pipe(
          take(1),
          map((data) => data?.response?.interceptsummary || []),
        )
        .subscribe((interceptSummary: InterceptSummary[]) => {
          this.dataSource.data = interceptSummary.map(
            (returnVal: InterceptSummary) => {
              return {
                ...returnVal,
                status: returnVal.status === undefined ? '' : returnVal.status,
                rowExpanded: false,
              };
            },
          );
          this.dataSource.data.forEach((data) => {
            const dat = data.time.split(':');
            data.time = dat[0].concat(':').concat(dat[1]);
          });

          //Store backup for when clearing filters so don't have to re-call api
          if (_firstTime) {
            this.defaultData = this.dataSource.data;
          }

          this.dataSource.filterPredicate = this.createFilter();

          const dynamicReasonIds = this.buildReasonDropdownFromData();
          this.reasonData = this.commonUtils.createTableColumn(
            ColumnIds.REASON,
            dynamicReasonIds,
            this.reasonData?.formControl ?? new FormControl(''),
          );

          const dynamicTypeIds = this.buildTypeDropdownFromData();
          this.typeData = this.commonUtils.createTableColumn(
            ColumnIds.TYPE_COLUMN,
            dynamicTypeIds,
            this.typeData?.formControl ?? new FormControl(''),
          );

          this.commonUtils.updateLoadingModal(false);
        });
    }
  }

  /**
   * Export filtered table data to Excel
   */
  exportExcel(): void {
    const filteredTable = this.dataSource.filteredData.map((data) => ({
      'TRACKING NUMBER': data.trackingNumber,
      TYPE: data.type,
      DATE: data.date,
      REASON: data.reason,
      TIME: data.time,
      ROUTE: data.route,
      STATUS: data.status,
    }));
    this.commonUtils.exportExcel([], EXCEL_FILE_NAME, filteredTable);
  }

  /**
   * Handle dropdown filter changes
   * @param column - Column identifier
   * @param $event - Selected filter values
   */
  onStatusChange(column: string, $event: string | string[]): void {
    this.closeAllExpandedRows();
    let searchData: TableColumn;
    switch (column) {
      case ColumnIds.TYPE_COLUMN:
        searchData = this.typeData;
        break;
      case ColumnIds.REASON:
        searchData = this.reasonData;
        break;
      case ColumnIds.STATUS_COLUMN:
        searchData = this.statusData;
        break;
      default:
        searchData = this.typeData;
        break;
    }
    setTimeout(() => {
      searchData.formControl.setValue($event);
      this.handleFilterUpdate();
    });
  }

  /**
   * Handle search input changes
   * @param $event - Search value
   * @param column - Column identifier
   */
  search($event: unknown, column: string) {
    if (column === ColumnIds.TIME && $event !== undefined) {
      this.timeData.formControl.setValue($event);
    }

    this.closeAllExpandedRows();
    this.handleFilterUpdate();
  }

  /**
   * Update date filters and refresh data
   * @param isFromDate - True for start date, false for end date
   */
  updateDate(isFromDate: boolean) {
    if (isFromDate && this.fromDateData.formControl.value) {
      const fromDate = new Date(this.fromDateData.formControl.value);
      this.toDateData.minDate = fromDate; // Set minDate correctly
      this.fromDateData.formControl.markAsTouched();
    }

    if (!isFromDate && this.toDateData.formControl.value) {
      const toDate = new Date(this.toDateData.formControl.value);
      this.fromDateData.maxDate = toDate; // Set maxDate correctly
      this.toDateData.formControl.markAsTouched();
    }

    this.closeAllExpandedRows();

    const fromDateValue = this.fromDateData.formControl?.value;
    const toDateValue = this.toDateData.formControl?.value;

    if (fromDateValue && toDateValue) {
      const fromDate = new Date(fromDateValue);
      const toDate = new Date(toDateValue);

      this.getSummary(
        formatDate(fromDate, 'MM/dd/yyyy', 'en-US').toString(),
        formatDate(toDate, 'MM/dd/yyyy', 'en-US').toString(),
      );
    }
  }

  /**
   * Build reason dropdown options from table data
   * @returns Array of reason filter options
   */
  private buildReasonDropdownFromData(): { id: string; selected: boolean }[] {
    const seen = new Set<string>();
    (this.dataSource?.data ?? []).forEach((row: InterceptSummary) => {
      const r = (row?.reason ?? '').trim();
      if (!r || r === '-') return;
      seen.add(r);
    });
    const sorted = Array.from(seen).sort((a, b) => a.localeCompare(b));
    const previous = new Map<string, boolean>(
      (this.reasonData?.ids ?? []).map((x: any) => [x.id, !!x.selected]),
    );

    return sorted.map((id) => ({
      id,
      selected: previous.has(id) ? previous.get(id)! : true,
    }));
  }

  /**
   * Build Type dropdown options from table data
   * @returns Array of Type filter options
   */
  private buildTypeDropdownFromData(): { id: string; selected: boolean }[] {
    const seen = new Set<string>();

    (this.dataSource?.data ?? []).forEach((row: InterceptSummary) => {
      const t = (row?.type ?? '').trim();
      if (!t || t === '-') return;
      seen.add(t);
    });

    const sorted = Array.from(seen).sort((a, b) => a.localeCompare(b));

    const previous = new Map<string, boolean>(
      (this.typeData?.ids ?? []).map((x: any) => [x.id, !!x.selected]),
    );

    return sorted.map((id) => ({
      id,
      selected: previous.has(id) ? previous.get(id)! : true,
    }));
  }

  /**
   * Reset all filters to default state
   */
  clearAllFilters(): void {
    this.closeAllExpandedRows();
    this.commonUtils.clearAllFilters(this.dataSource, null, [
      this.trackingNumData.formControl,
      this.typeData.formControl,
      this.reasonData.formControl,
      this.fromDateData.formControl,
      this.toDateData.formControl,
      this.timeData.formControl,
      this.routeData.formControl,
      this.statusData.formControl,
    ]);
    this.resetSelectDropdowns.next(true);
    this.dataSource.data = this.defaultData;
    this.resetDateRange();
  }

  /**
   * Expand or collapse row details
   * @param index - Row index in filtered data
   */
  handleRowExpand(index: number) {
    const aboveRow = this.dataSource.filteredData[index];
    const displayDataIndex = this.dataSource.data.findIndex(
      (value) =>
        value.trackingNumber === aboveRow.trackingNumber &&
        value.date === aboveRow.date &&
        value.reason === aboveRow.reason &&
        value.type === aboveRow.type,
    );

    const newData = this.dataSource.data;
    //Set selected row to open or close so the chevron will update
    newData[displayDataIndex] = {
      ...aboveRow,
      rowExpanded: !aboveRow.rowExpanded,
    };

    if (aboveRow.rowExpanded === false) {
      //If not already expanded then add the new expanded row below the current row
      newData.splice(displayDataIndex + 1, 0, {
        trackingNumber: '-',
        type: '-',
        reason: '-',
        date: '-',
        time: '-',
        route: '-',
        status: '-',
        instructions: '-',
        primaryColor: displayDataIndex % 2 === 0,
        displayedData: aboveRow.type,
        details: aboveRow,
      });
    } else {
      //If already expanded then close
      newData.splice(displayDataIndex + 1, 1);
    }

    //Update table with new row
    this.dataSource.data = newData;
  }

  /**
   * Collapse all expanded rows
   */
  closeAllExpandedRows() {
    this.dataSource.data = this.dataSource.data
      .map((val) => {
        return { ...val, rowExpanded: false };
      })
      .filter((val) => val.trackingNumber !== '-');
  }

  /**
   * Apply all active filters to table
   */
  handleFilterUpdate() {
    const data: FilterTypes = {
      trackingNumber: this.trackingNumData.formControl.value.trim(),
      type: this.typeData.formControl.value ?? '',
      reason: this.reasonData.formControl.value ?? '',
      fromDate: this.fromDateData.formControl.value ?? '',
      toDate: this.toDateData.formControl.value ?? '',
      time: this.timeData.formControl.value,
      route: this.routeData.formControl.value.trim().toLowerCase(),
      status: this.statusData.formControl.value,
    };

    this.dataSource.filter = JSON.stringify(data);
  }

  /**
   * Check if intercept has expandable details
   * @param intercept - Intercept summary record
   * @returns True if row contains extra information
   */
  containsExtraInfo(intercept: InterceptSummary) {
    return (
      intercept.instructions ||
      intercept.consigneeAddress ||
      intercept.redirectAddress ||
      intercept.accessPoint1 ||
      intercept.accessPoint2 ||
      intercept.leaveAt ||
      intercept.leaveWithNeighbor ||
      intercept.pdidetails
    );
  }

  /**
   * Create custom filter predicate for table
   * @returns Filter function
   */
  private createFilter(): (data: InterceptSummary, filter: string) => boolean {
    return (data: InterceptSummary, filter: string) => {
      const filters = JSON.parse(filter) as InterceptSummary;

      return Object.keys(filters).every((filterKey) => {
        //Allows opening of row if filters are applied already
        if (
          data.trackingNumber === '-' ||
          filters[filterKey as keyof InterceptSummary] === ''
        ) {
          return true;
        }

        if (filters[filterKey as keyof InterceptSummary] === 'n/a') {
          return false;
        }

        return this.filterByColumn(filterKey, data, filters);
      });
    };
  }

  /**
   * Filter data by specific column
   * @param filterKey - Column identifier
   * @param data - Row data
   * @param filters - Active filters
   * @returns True if row matches filter
   */
  private filterByColumn(
    filterKey: string,
    data: InterceptSummary,
    filters: InterceptSummary,
  ) {
    switch (filterKey) {
      case ColumnIds.TRACKING:
        return data.trackingNumber
          ?.toLocaleLowerCase()
          .includes(filters.trackingNumber?.toLocaleLowerCase());

      case ColumnIds.TYPE_COLUMN:
        return (filters.type as unknown as []).some(
          (value) => data.type === value,
        );
      case ColumnIds.REASON:
        return (filters.reason as unknown as []).some(
          (value) => data.reason === value,
        );
      case ColumnIds.TIME:
        return data.time.includes(filters.time);

      case ColumnIds.ROUTE:
        if (data.route === null) {
          return false;
        }
        return data.route?.includes(filters.route);

      case ColumnIds.STATUS_COLUMN:
        return (filters.status as unknown as []).some((value: string) =>
          data.status?.toLowerCase().includes(value?.toLowerCase()),
        );

      default:
        return true;
    }
  }

  /**
   * Reset date range to default values
   */
  private resetDateRange() {
    //Default from date is 6 weeks before today's date
    this.fromDateData = {
      placeholder: this.TIME_PLACEHOLDERS.START_DATE,
      formControl: new FormControl(
        new Date(
          this.currentDate.getFullYear(),
          this.currentDate.getMonth(),
          this.currentDate.getDate() - 7,
        ),
      ),
      minDate: new Date(
        this.currentDate.getFullYear(),
        this.currentDate.getMonth(),
        this.currentDate.getDate() - 42,
      ),
      maxDate: new Date(
        this.currentDate.getFullYear(),
        this.currentDate.getMonth(),
        this.currentDate.getDate() + 42,
      ),
    };

    //Default to date is 6 weeks after today's date
    this.toDateData = {
      placeholder: this.TIME_PLACEHOLDERS.END_DATE,
      formControl: new FormControl(new Date()),
      minDate: new Date(
        this.currentDate.getFullYear(),
        this.currentDate.getMonth(),
        this.currentDate.getDate() - 42,
      ),
      maxDate: new Date(
        this.currentDate.getFullYear(),
        this.currentDate.getMonth(),
        this.currentDate.getDate() + 42,
      ),
    };

    this.toDateData.formControl.markAsUntouched();
    this.fromDateData.formControl.markAsUntouched();
  }

  /**
   * Check if any filters are active
   * @returns True if filters are enabled
   */
  get isFilterEnabled() {
    return (
      this.fromDateData?.formControl.touched ||
      this.toDateData?.formControl.touched ||
      this.trackingNumData?.formControl.value !== '' ||
      this.timeData?.formControl.value !== '' ||
      this.routeData?.formControl.value !== '' ||
      this.typeData?.formControl.value !== '' ||
      this.reasonData?.formControl.value !== '' ||
      this.statusData?.formControl.value !== ''
    );
  }
}
