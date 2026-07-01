import { formatDate } from '@angular/common';
import { Injectable, signal } from '@angular/core';
import {
  AbstractControl,
  FormControl,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { SORTS_TYPES } from '@common-models/common.model';
import { Items } from '@common-models/items.model';
import { TableColumn } from '@common-models/table-column.model';
import { LATITUDE_LONGITUDE } from '@enums/lat-long.enum';
import {
  REGEX_PATTERNS,
  SpecialCharacters,
} from '@enums/special-characters.enum';
import { LinkedSite, LocationGroup } from '@models/admin/location-admin.model';
import {
  FileUploadResponse,
  FileUploadResults,
} from '@models/file-upload-results.model';
import {
  Observable,
  catchError,
  from,
  map,
  mergeMap,
  of,
  take,
  tap,
  toArray,
} from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';

@Injectable({
  providedIn: 'root',
})
export class CommonUtils {
  showBanner = signal<boolean>(false);
  bannerType = signal<BANNER_TYPE>(BANNER_TYPE.DOWNLOAD_SUCCESSFUL);
  unknownBannerText = signal('');
  errorMessage: string[] | string | null = [''];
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
  updateBannerType400Error(message: string) {
    this.updateBannerType(BANNER_TYPE.API_400_ERROR);
    this.unknownBannerText.set(message);
  }
  updateInterceptError(trackingNumber: string) {
    this.updateBannerType(BANNER_TYPE.INTERCEPT_ERROR);
    this.unknownBannerText.set(trackingNumber);
  }
  updateBanner(newValue: boolean) {
    this.showBanner.set(newValue);
  }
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
        regex = /[0-9-]/;
        break;
    }
    if (regex.test(event.key)) {
      return true;
    } else {
      event.preventDefault();
      return false;
    }
  }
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
  selectAllForCheckedColumn(selectedColumnList: Items[], selectAll: boolean) {
    selectedColumnList.forEach((item) => {
      item.selected = !selectAll;
    });
  }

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
  getFormattedDate(date: Date) {
    if (date) {
      return new Date(date.getTime() - date.getTimezoneOffset() * 60000)
        .toISOString()
        .split('T')[0];
    } else {
      return '';
    }
  }
  convertBase64toPdf(base64String: string, fileName: string) {
    const source = `data:application/pdf;base64,${base64String}`;
    const link = document.createElement('a');
    link.href = source;
    link.download = `${fileName}.pdf`;
    link.click();
    link.remove();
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
    if (year && month && day) {
      return new Date(year, month - 1, day);
    } else {
      return new Date();
    }
  }

  generateUploadString(
    date: Date,
    locationCode: string,
    loginId: string,
  ): string {
    const formattedDate = date.toISOString().split('T')[0];
    return `${formattedDate}-${locationCode}-${loginId}-Upload`;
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

  async readFile(file: File): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result as string);
      reader.onerror = (error) => reject(error);
      reader.readAsText(file);
    });
  }

  sortLinkedSite(
    array: LinkedSite[] | LocationGroup[],
  ): LinkedSite[] | LocationGroup[] {
    return array.sort((a, b) => a.code.localeCompare(b.code)) || [];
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
      offset = `${sign}${hours?.padStart(2, '0')}${(minutes ?? '00').padStart(2, '0')}`;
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
              let rejectedVals = val.response?.resultMessages ?? [];

              if (
                val.response.message &&
                !val.response.message?.includes('Item(s) not valid:[]') &&
                val?.response?.message
              ) {
                const items = RegExp(/\[(.*?)\]/).exec(
                  val.response.message.toString(),
                );

                if (items) {
                  rejectedVals =
                    items[1]
                      ?.split(', ')
                      ?.map((val) => `Item not valid: ${val.trim()}`) ?? [];
                }
              }

              this.fileUploadResponse.update((resp: FileUploadResults) => ({
                fileName: resp?.fileName ?? '',
                uniqueUploadId: resp?.uniqueUploadId ?? '',
                fileSize: resp?.fileSize ?? 0,
                accepted:
                  resp?.accepted +
                  (val.response.itemsAccepted ?? val.response.accepted ?? 0),
                rejected: [...resp?.rejected, ...(rejectedVals ?? [])],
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
    );
  }
}
