import { ComponentType } from '@angular/cdk/overlay';
import { formatDate } from '@angular/common';
import { Injectable, inject, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import {
  Observable,
  catchError,
  finalize,
  from,
  map,
  mergeMap,
  of,
  take,
  tap,
  toArray,
} from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import { ExitModalComponent } from 'src/app/components/shared/modal/exit-modal/exit-modal.component';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { REGEX_PATTERNS, SpecialCharacters } from '../../enums';
import { LATITUDE_LONGITUDE } from '../../enums/lat-long.enum';
import {
  LinkedSite,
  LocationGroup,
} from '../../models/admin/location-admin.model';
import { SORTS_TYPES } from '../../models/common/common.model';
import { Items } from '../../models/common/items.model';
import { TableColumn } from '../../models/common/table-column.model';
import {
  FileUploadResponse,
  FileUploadResults,
} from '../../models/file-upload-results.model';

@Injectable({
  providedIn: 'root',
})
export class CommonUtils {
  private lockLoadingModalUpdate = false;
  private dialog = inject(MatDialog);
  showLoadingModal = signal<boolean>(false);
  showBanner = signal<boolean>(false);
  bannerType = signal<BANNER_TYPE>(BANNER_TYPE.DOWNLOAD_SUCCESSFUL);
  errorMessage: string[] | string | null = [''];
  unknownBannerText = signal('');
  errorHref!: string;
  fileUploadResponse = signal<FileUploadResults>({
    uniqueUploadId: '',
    fileName: '',
    fileSize: 0,
    accepted: 0,
    rejected: [],
    received: 0,
    itemsNonProcessed: [],
  });

  /**
   * Flipping this will display the Loading Overlay (app-loading-modal) in app-component
   *
   * @param {boolean} newValue
   * @memberof CommonUtils
   */
  updateBannerType400Error(message: string) {
    this.showLoadingModal.set(true);
    this.updateBannerType(BANNER_TYPE.API_400_ERROR);
    this.unknownBannerText.set(message);
  }

  /**
   * Flipping this will display the Loading Overlay (app-loading-modal) in app-component
   *
   * @param {boolean} newValue
   * @memberof CommonUtils
   */
  updateInterceptError(trackingNumber: string) {
    this.updateBannerType(BANNER_TYPE.INTERCEPT_ERROR);
    this.unknownBannerText.set(trackingNumber);
  }

  /**
   * Flipping this will display the Loading Overlay (app-loading-modal) in app-component
   *
   * @param {boolean} newValue
   * @memberof CommonUtils
   */
  updateLoadingModal(newValue: boolean) {
    if (!this.lockLoadingModalUpdate) {
      this.showLoadingModal.set(newValue);
    }
  }

  /**
   * Locking the loading modal
   *
   * @param {boolean} disableUpdateLoadingModal
   * @memberof CommonUtils
   */
  lockUpdateLoadingModal(disableUpdateLoadingModal: boolean) {
    this.lockLoadingModalUpdate = disableUpdateLoadingModal;
  }

  /**
   * Flipping this will display the banner
   *
   * @param {boolean} newValue
   * @memberof CommonUtils
   */
  updateBanner(newValue: boolean) {
    this.showBanner.set(newValue);
  }

  /**
   * Setting this will change what banner is displayed and then displays it
   *
   * @param {BANNER_TYPE} newValue
   * @memberof CommonUtils
   */
  updateBannerType(
    newValue: BANNER_TYPE,
    errorMessage?: string[] | string | null,
    fileUploadResponse?: FileUploadResults,
    href?: string,
  ) {
    this.showBanner.set(false);
    setTimeout(() => {
      this.bannerType.set(newValue);
      this.showBanner.set(true);
      this.errorMessage = errorMessage ?? null;
      if (fileUploadResponse) {
        this.fileUploadResponse.set(fileUploadResponse);
      }
      this.errorHref = href ?? '';
    }, 500);
  }

  /**
   * Prevent specific characters from being added to an input text field
   * based on SpecialCharacters enum passed in
   * @param {*} event
   * @param {SpecialCharacters} [regexType=SpecialCharacters.ALPHABET_NUMBER]
   * @return {*}  {boolean}
   * @memberof CommonUtils
   */
  preventSpecialCharacters(
    event: KeyboardEvent,
    regexType: SpecialCharacters = SpecialCharacters.ALPHABET_NUMBER,
  ): boolean {
    let regex = /[\s\S]*/;
    switch (regexType) {
      case SpecialCharacters.DOT:
        regex = /[a-zA-Z0-9.-]/;
        break;
      case SpecialCharacters.DOT_SPACE_ALLOW:
        regex = /[a-zA-Z 0-9.-]/;
        break;
      case SpecialCharacters.ALPHABET_ONLY:
        regex = /[a-zA-Z]/;
        break;
      case SpecialCharacters.ALPHA_SPACE_ONLY:
        regex = /[a-zA-Z ]/;
        break;
      case SpecialCharacters.ALPHA_SPACE_DASH:
        regex = /[a-zA-Z -]/;
        break;
      case SpecialCharacters.ALPHABET_NUMBER:
        regex = /[a-zA-Z0-9 ]/;
        break;
      case SpecialCharacters.ALPHABET_NUMBER_NO_SPACE:
        regex = /[a-zA-Z0-9]/;
        break;
      case SpecialCharacters.NO_SPACE:
        regex = /[a-zA-Z0-9]/;
        break;
      case SpecialCharacters.SOME:
        regex = /[a-zA-Z0-9+-_@]/;
        break;
      case SpecialCharacters.ADDRESS:
        regex = /[a-zA-Z0-9.,\- ]/;
        break;
      case SpecialCharacters.NUMBER_ONLY:
        regex = /\d/;
        break;
      case SpecialCharacters.LAT_LONG:
        regex = /[0-9.-]/;
        break;
      case SpecialCharacters.SPECIAL_WITH_PERIOD:
        regex = /[0-9.]/;
        break;
      case SpecialCharacters.COMMA:
        regex = /[a-zA-Z0-9,]/;
        break;
      case SpecialCharacters.EMAIL:
        regex = /[a-z0-9_+-@]/;
        break;
      case SpecialCharacters.CURRENCY_USD:
        regex = /[$0-9.]/;
        break;
      case SpecialCharacters.TIME:
        regex = /[0-9:]/;
        break;
      case SpecialCharacters.CURRENCY:
        regex = /([A-Z])/;
        break;
      case SpecialCharacters.LINKED_SITES:
        regex = /[a-zA-Z0-9 ,/]/;
        break;
      case SpecialCharacters.DECIMAL_NUMBER:
        regex = /^[0-9]*\.?[0-9]*$/;
        break;
      case SpecialCharacters.DATE_NEGATIVE_NUMBER:
        regex = /[0-9\-]/;
        break;
    }
    if (regex.test(event.key)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }

  /**
   * Convert passed in columns and data source to a string to feed into
   * mat table filter function
   *
   * @param {TableColumn[]} columns
   * @param {MatTableDataSource<any>} dataSource
   * @param {TableColumn[]} [selectColumns]
   * @memberof CommonUtils
   */
  searchFilter<T>(
    columns: TableColumn[],
    dataSource: MatTableDataSource<T>,
    selectColumns?: TableColumn[],
  ) {
    let newData = {};
    let newSelectData = {};
    columns.forEach((data) => {
      newData = { ...newData, [data.itemId]: data.formControl.value };
    });
    if (selectColumns) {
      selectColumns.forEach((data) => {
        newSelectData = {
          ...newSelectData,
          [data.itemId]: data.ids.length > 1 ? data.ids : data.ids[0],
        };
      });
      newData = { ...newData, ...newSelectData };
    }
    dataSource.filter = JSON.stringify(newData);
  }

  /**
   * Common function to export table as a CSV file
   *
   * @param {string[]} columnHeading
   * @param {string} _fileName
   * @param {any[]} data
   * @param {string[]} [excludedFields]
   * @memberof CommonUtils
   */
  exportExcel<T>(
    columnHeading: string[] | null = null,
    fileName: string,
    data: T[],
    excludedFields: string[] = [
      'actions',
      'ACTIONS',
      'action',
      'version',
      'defaultLanguage',
      'userType',
      'pickUpsAssigned',
      'displayLoop',
      'index',
      'availability',
      'AVAILABILITY',
    ],
  ): void {
    // init stuff
    const dataToExport: string[][] = [];
    if (columnHeading) {
      const filteredColumnHeading = columnHeading.filter(
        (value) => !excludedFields.includes(value.toLowerCase()),
      );

      // push headers as first row
      dataToExport.push(filteredColumnHeading);
    }

    // write each value to an array, push to array of arrays for worksheet
    data.forEach((row) => {
      const exportedRow: string[] = [];
      for (const key in row) {
        if (!excludedFields.includes(key.toLowerCase())) {
          exportedRow.push((row as keyof object)[key]);
        }
      }
      dataToExport.push(exportedRow);
    });

    this.downloadCSV(dataToExport, fileName);
    this.updateBannerType(BANNER_TYPE.DOWNLOAD_SUCCESSFUL);
  }

  /**
   * Create column search objects
   *
   * @param {string} columnId
   * @param {Items[]} [ids=[]]
   * @param {string} [formControl=new FormControl('')]
   * @return {*}  {TableColumn}
   * @memberof CommonUtils
   */
  createTableColumn(
    columnId: string,
    ids: Items[] = [],
    formControl = new FormControl(''),
  ): TableColumn {
    return {
      itemId: columnId,
      ids: ids,
      formControl: formControl,
    };
  }

  /**
   *  Create filter function for mat table (intentionally
   * got rid of some typing to make generic)
   *
   * @return {*}  {(data: any, filter: string) => boolean}
   * @memberof CommonUtils
   */
  createFilter<T>(): (data: T, filter: string) => boolean {
    return (data: T, filter: string) => {
      const filterValues = JSON.parse(filter);
      return Object.keys(filterValues).every((filterKey: string) => {
        const value = filterValues[filterKey];
        const rowValue = (data as never)[filterKey];
        const searchData = (rowValue as string)?.toString().toLowerCase() || '';
        const searchValue = value?.toString().toLowerCase();

        const isMultiSelect = searchValue.includes(',');
        return isMultiSelect
          ? [...value].find(
              (item: string) => item.toLowerCase() === searchData,
            ) !== undefined
          : searchData.includes(searchValue);
      });
    };
  }

  /**
   * Reset all filters, based on the data passed in.
   * To be used with Text Searches, and Dropdown Searches. NOT STATUS DROPDOWN!
   *
   * @param {MatTableDataSource<any>} dataSource
   * @param {*} originalData
   * @param {FormControl[]} textFields
   * @param {TableColumn[]} [selectFields]
   * @memberof CommonUtils
   */
  clearAllFilters<T>(
    dataSource: MatTableDataSource<T>,
    originalData: T[] | null,
    textFields: FormControl[],
    selectFields?: TableColumn[],
  ) {
    dataSource.filter = '';
    if (originalData !== null) {
      dataSource.data = originalData;
    }
    textFields.forEach((item) => {
      item.setValue('');
      item.markAsPristine();
      item.markAsUntouched();
    });
    if (selectFields) {
      selectFields.forEach((field) => {
        field.ids = [];
      });
    }
  }

  /**
   *
   *
   * @param {Items[]} selectedColumnList
   * @param {boolean} selectAll
   * @return {*}  {*}
   * @memberof CommonUtils
   */
  selectAllForCheckedColumn(selectedColumnList: Items[], selectAll: boolean) {
    selectedColumnList.forEach((item) => {
      item.selected = !selectAll;
    });
  }

  /**
   *  Validate Lat Long Inputs for FormControls.
   * Doesn't allow Long > 180 or < -180
   * Doesn't allow Lat > 90 or < -90
   *
   * @param {LATITUDE_LONGITUDE} value
   * @return {*}  {ValidatorFn}
   * @memberof CommonUtils
   */
  latLongValidator(value: LATITUDE_LONGITUDE): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const regex = /(-?)(\d{2,3})(\.)(\d{8,10})/;
      const isValidLongitude =
        regex.test(control.value) &&
        control.value < 180.000000001 &&
        control.value > -180.00000001;
      const isValidLatitude =
        regex.test(control.value) &&
        control.value < 90.0000000001 &&
        control.value > -90.000000001;
      if (value === LATITUDE_LONGITUDE.LATITUDE) {
        return !isValidLatitude ? { latLongInvalid: true } : null;
      }
      if (value === LATITUDE_LONGITUDE.LONGITUDE) {
        return !isValidLongitude ? { latLongInvalid: true } : null;
      }
      return null;
    };
  }

  /**
   * Used to get formated date yyyy-mm-dd
   *
   * @param {Date} date
   * @return {*}
   * @memberof CommonUtils
   */
  getFormattedDate(date: Date) {
    if (date) {
      return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString()
        .split('T')[0];
    } else {
      return '';
    }
  }

  /**
   * Used to convert a base64 string from BE into a PDF
   *
   * @param {string} base64String
   * @param {string} fileName
   * @memberof CommonUtils
   */
  convertBase64toPdf(base64String: string, fileName: string) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}.pdf`;
    link.click();
    link.remove();
  }

  openExitModal<T>(
    modal: ComponentType<unknown> | null,
    data: T,
    touched = false,
    minWidth = '25rem',
  ) {
    if (touched) {
      this.dialog.afterAllClosed.pipe(take(1)).subscribe(() => {
        this.dialog.open(ExitModalComponent, {
          width: '20rem',
          height: '14rem',
          disableClose: true,
          autoFocus: false,
          data: {
            modal: modal,
            data: data,
            minWidth,
          },
        });
      });
    }
    this.dialog.closeAll();
  }

  openWarningModal<T>(data: T) {
    return this.dialog.open(WarningModalComponent, {
      width: '24.375rem',
      minHeight: '15.2rem',
      disableClose: true,
      autoFocus: false,
      data: data,
    });
  }

  updateDropdown(dropdownOpen: boolean[], index: number) {
    return dropdownOpen.map((value, i) => {
      if (i !== index) {
        return false;
      } else {
        return !value;
      }
    });
  }

  sortLinkedSite(
    array: LinkedSite[] | LocationGroup[],
  ): LinkedSite[] | LocationGroup[] {
    return array.sort((a, b) => a.code.localeCompare(b.code)) || [];
  }

  getSort(sortType: string): string {
    switch (sortType) {
      case SORTS_TYPES.SUNRISE:
        return 'S';
      case SORTS_TYPES.MORNING:
        return 'M';
      case SORTS_TYPES.DAY:
        return 'D';
      case SORTS_TYPES.TWILIGHT:
        return 'T';
      case SORTS_TYPES.NIGHT:
        return 'N';
      case SORTS_TYPES.PRELOAD:
        return 'P';
      case SORTS_TYPES.LOCAL:
        return 'L';
      case SORTS_TYPES.AFTERNOON:
        return 'A';
      default:
        return '';
    }
  }

  getDateStringFromFormattedDate(date: string) {
    const time = date.split(' ')?.[1] ?? '12:00';
    const dateWithTime = `${date.split(' ')[0]} ${time}`;
    const convertedDate = new Date(dateWithTime);
    return convertedDate.toDateString();
  }

  getDateFromString(date: string) {
    const [year, month, day] = date?.split('-').map(Number);
    return new Date(year, month - 1, day);
  }

  generateUploadString(
    date: Date,
    locationCode: string,
    loginId: string,
  ): string {
    const formattedDate = date.toISOString().split('T')[0];
    return `${formattedDate}-${locationCode}-${loginId}-Upload`;
  }

  openPackageInterceptPopup(trackingNumber: string, isLocalIntercept = false) {
    return this.dialog.open(PackageInterceptConfirmationModalComponent, {
      width: '24.38rem',
      disableClose: true,
      data: {
        trackingNumber: trackingNumber,
        isLocalIntercept,
      },
    });
  }

  sanitizePaste(
    event: ClipboardEvent,
    type: keyof typeof REGEX_PATTERNS = 'alphanumeric',
  ) {
    event.preventDefault();

    const target = event.target as HTMLInputElement | HTMLTextAreaElement;
    const pastedInput: string =
      event.clipboardData?.getData('text/plain') ?? '';

    const regex = REGEX_PATTERNS[type];
    if (!regex) {
      console.warn(
        `Regex type "${type}" not found. Falling back to alphanumeric.`,
      );
      return;
    }

    let cleaned = pastedInput
      .split('')
      .filter((char) => regex.test(char))
      .join('');

    const maxLength = target.maxLength > 0 ? target.maxLength : Infinity;
    const start = target.selectionStart ?? 0;
    const end = target.selectionEnd ?? 0;
    const currentLength = target.value.length - (end - start);

    if (currentLength + cleaned.length > maxLength) {
      cleaned = cleaned.substring(0, maxLength - currentLength);
    }

    target.setRangeText(cleaned.trim(), start, end, 'end');
    target.dispatchEvent(new Event('input', { bubbles: true }));
  }
  /*************************************************/

  private downloadCSV(data: string[][], exportFileName: string) {
    const formattedData = data
      .map((row) =>
        row
          .map((cell) => {
            if (/["\n,]/.test(cell)) {
              return `"${String(cell).replace(/"/g, '""')}"`;
            }
            return cell;
          })
          .join(','),
      )
      .join('\n');
    const blob = new Blob([formattedData], { type: 'application/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.download = `${exportFileName}.csv`;
    a.href = url;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }

  createLocalDate(date: string, time: string, timeZone: string): Date {
    const combined = new Date(`${date} ${time}`);

    // Get offset like "+0100" from IANA zone
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone,
      timeZoneName: 'shortOffset',
    }).formatToParts(combined);

    const offsetText =
      parts.find((p) => p.type === 'timeZoneName')?.value ?? 'GMT';

    let offset = '+0000';

    const match = offsetText.match(/^GMT([+-])(\d{1,2})(?::?(\d{2}))?$/);
    if (match) {
      const [, sign, hours, minutes] = match;
      offset = `${sign}${hours.padStart(2, '0')}${(minutes ?? '00').padStart(2, '0')}`;
    }

    const normalized = formatDate(
      combined,
      'yyyy-MM-ddTHH:mm:ss',
      'en-US',
      offset,
    );

    return new Date(normalized);
  }

  runFileUploadCallsInChunks(
    calls$: {
      numbers: string[];
      call$: Observable<FileUploadResponse>;
    }[],
    uniqueUploadId: string,
    fileName: string,
    fileSize: number,
    chunkSize = 10,
  ): Observable<boolean> {
    this.fileUploadResponse.set({
      uniqueUploadId,
      fileName,
      fileSize,
      accepted: 0,
      rejected: [],
      received: 0,
      itemsNonProcessed: [],
    });

    return from(calls$).pipe(
      mergeMap(
        ({ numbers, call$ }) =>
          call$.pipe(
            tap((val) => {
              this.fileUploadResponse.update((resp: FileUploadResults) => ({
                fileName: resp?.fileName ?? '',
                uniqueUploadId: resp?.uniqueUploadId ?? '',
                fileSize: resp?.fileSize ?? 0,
                accepted:
                  resp?.accepted +
                  (val.response.itemsAccepted ?? val.response.accepted ?? 0),
                rejected: [
                  ...resp?.rejected,
                  ...(val.response?.resultMessages ??
                    val.response?.message ??
                    []),
                ],
                received:
                  resp?.received +
                  (val.response.itemsAccepted ?? val.response.accepted ?? 0) +
                  (val.response.itemsRejected ?? val.response.rejected ?? 0) +
                  (val.response.itemsNonProcessed ?? 0),
                itemsNonProcessed: resp?.itemsNonProcessed ?? [],
              }));
            }),
            catchError((val) => {
              this.fileUploadResponse.update(
                (resp: FileUploadResults | null) => ({
                  fileName: resp?.fileName ?? '',
                  uniqueUploadId: resp?.uniqueUploadId ?? '',
                  fileSize: resp?.fileSize ?? 0,
                  accepted: resp?.accepted ?? 0,
                  rejected: resp?.rejected ?? [],
                  received: resp?.received + val.nonProcessed,
                  itemsNonProcessed: [
                    ...(resp?.itemsNonProcessed ?? []),
                    ...numbers,
                  ],
                }),
              );
              return of({ val: val, nums: val.numbers });
            }),
          ),
        chunkSize,
      ),
      toArray(),
      map(() => this.fileUploadResponse()?.itemsNonProcessed.length === 0),
      take(1),
      finalize(() => {
        this.updateLoadingModal(false);
      }),
    );
  }
}
