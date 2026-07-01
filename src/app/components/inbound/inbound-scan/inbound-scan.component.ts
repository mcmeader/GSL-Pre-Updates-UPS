import { DatePipe, formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject, signal, viewChild } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import type { Items } from '@common-models/items.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { TableColumn } from '@models/common/table-column.model';
import type {
  InboundListResponse,
  InboundScanItemRequest,
} from '@models/inbound/inbound-scan';
import { UserService } from '@services/admin/user/user.service';
import { InboundScanService } from '@services/inbound/inbound/inbound-scan.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { Intercept } from '@shared/intercept';
import {
  FileParseType,
  FileReturn,
  ParsedFileData,
} from '@shared/modal/file-upload/file-upload.constants';
import { validateMultipleTrackingFormats } from '@shared/validators';
import { AddNewScanComponent } from '@table-components/add-new-scan/add-new-scan.component';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { TableTrackingNumberCellComponent } from '@table-components/table-tracking-number-cell/table-tracking-number-cell.component';
import { TableComponent } from '@table-components/table/table.component';
import { CommonUtils } from '@utils/common/common.utils';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import {
  BehaviorSubject,
  catchError,
  from,
  map,
  mergeMap,
  of,
  switchMap,
  take,
  toArray,
} from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import type { InboundScan } from './inbound-scan.constants';
import {
  COLUMN_CONFIG,
  ColumnIds,
  ColumnText,
  CONSTS,
} from './inbound-scan.constants';

@Component({
  selector: 'app-inbound-scan',
  templateUrl: './inbound-scan.component.html',
  imports: [
    AddNewScanComponent,
    DatePipe,
    FormDatePickerComponent,
    IonCol,
    IonRow,
    ReactiveFormsModule,
    TableComponent,
    TableHeaderDropdownComponent,
    TableSearchComponent,
    TableTrackingNumberCellComponent,
  ],
  styleUrls: ['./inbound-scan.component.scss'],
})
export class InboundScanComponent extends Intercept implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _fb = inject(FormBuilder);
  private readonly _inboundScanService = inject(InboundScanService);
  private readonly _tableFilterUtils = inject(TableFilterUtilsService);
  private readonly userService = inject(UserService);

  readonly childTable = viewChild.required<TableComponent>('childTable');

  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = CONSTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly tableData = signal<InboundScan[]>([]);

  readonly ColumnIds = ColumnIds;
  readonly ColumnText = ColumnText;
  form!: FormGroup;
  currDate = new Date();
  dropdownOpen = [false];
  sortCodeOption: Items[] = [];
  readonly PARSE_TYPE = FileParseType;
  readonly displayedColumns = Object.values(ColumnIds);
  groupDataRows = Object.assign(
    {},
    {
      trackingNumber: this._tableFilterUtils.getGroupSpans(
        ['trackingNumber'],
        [],
      ),
    },
  );
  sortCode = this.createTableColumn(ColumnIds.SORT_CODE);
  sortDate = this.createTableColumn(ColumnIds.SORT_DATE);
  trackingNumberData = this.createTableColumn(ColumnIds.TRACKING_NUMBER);

  isFileUpload = false;

  constructor() {
    super();
  }

  ngOnInit(): void {
    this.form = this._fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: [null, Validators.required],
      trackingNumbers: [
        '',
        [
          [
            Validators.required,
            validateMultipleTrackingFormats([
              { prefix: '1Z', suffixLength: 16, label: 'Tracking number' },
              { prefix: 'B', suffixLength: 9, label: 'Bag Load Tracking' },
              { prefix: 'B', suffixLength: 10, label: 'Bag Load Tracking' },
              {
                prefix: 'SC',
                suffixLength: 10,
                label: 'Seal Control Tracking',
              },
              {
                prefix: '',
                suffixLength: 11,
                label: 'PTN Control Tracking',
              },
            ]),
          ],
        ],
      ],
    });

    this.userService
      .getCurrentUser$()
      .pipe(
        switchMap(() => {
          this.resetState();
          return this.getIntercepts();
        }),
      )
      .subscribe();
  }
  resetState() {
    this.tableData.set([]);
    if (this.childTable) {
      this.childTable().dataSource.data = [...(this.tableData() || [])];
      this.setSortCodeOption();
    }
    this.form.reset({
      sortDate: new Date(),
    });
  }
  setSortCodeOption() {
    this.sortCodeOption = [];
    this.childTable()?.dataSource.data.forEach((item: any) => {
      const isSortCodeAdded = this.sortCodeOption.find(
        (i) => i.id === item.sortCode,
      );
      if (!isSortCodeAdded) {
        this.sortCodeOption.push({
          id: item.sortCode,
          selected: true,
        });
      }
    });
  }

  search() {
    this.commonUtils.searchFilter(
      [this.trackingNumberData, this.sortDate],
      this.childTable()?.dataSource,
      [this.sortCode],
    );
  }

  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.SORT_CODE) {
      this.sortCode.formControl.setValue($event as string);
    }
    this.search();
  }

  addInboundScan(newRecords: FileReturn) {
    const requests: InboundScanItemRequest[][] = newRecords.returnData.map(
      (val) =>
        val.map((record) => ({
          trackingNumber: record.trackingNumber,
          sortDate: formatDate(
            this.form.get('sortDate')?.value,
            'yyyy-MM-dd',
            'en-US',
          ),
          sortCode: this.form.get('sortCode')?.value,
        })),
    );

    const calls$ = requests.map((request) =>
      this._inboundScanService.addInboundScan({ request }).pipe(
        map((inboundScanResponse) => {
          const response = inboundScanResponse?.response;
          const webResponse = response?.webResponse;
          const tableData = webResponse?.flatMap((item) => {
            const list: InboundListResponse[] = [];

            (item.inboundList as InboundListResponse[]).forEach((listVal) => {
              if (
                !list.some(
                  (val) =>
                    val.response.flex === listVal.response.flex &&
                    val.response.reason === listVal.response.reason &&
                    val.response.status === listVal.response.status,
                )
              ) {
                list.push(listVal);
              }
            });

            return list.map((inbound) => ({
              sortDate: item.request.sortDate,
              sortCode: item.request.sortCode,
              trackingNumber: item.request.trackingNumber,
              status: inbound.response.status,
              reason: inbound.response.reason,
              flex: inbound.response.flex,
            }));
          });

          const record = this.tableData().find(
            (i) => i.trackingNumber === request[0]?.trackingNumber,
          );

          if (record) {
            this.tableData.update((current) => {
              const updated = current.map((item) => {
                if (item.trackingNumber == record.trackingNumber) {
                  return {
                    ...item,
                    ...request[0],
                  };
                }
                return { ...item };
              });
              return [...updated];
            });
          } else {
            this.tableData.update((current) => {
              return [...tableData, ...current];
            });
          }

          this.childTable().dataSource.data = [...(this.tableData() || [])];
          this.groupDataRows = {
            ...{
              trackingNumber: this._tableFilterUtils.getGroupSpans(
                ['trackingNumber'],
                this.tableData(),
              ),
            },
          };

          this.setSortCodeOption();
        }),
        catchError(() => {
          return of(null);
        }),
      ),
    );

    const intercepts: string[] = [];

    this.intercepts().forEach((val) =>
      newRecords.returnData.flatMap((record) => {
        return record.forEach((record: ParsedFileData) => {
          if (val.trackingNumber === record.trackingNumber) {
            intercepts.push(val.trackingNumber);
          }
        });
      }),
    );

    if (intercepts.length === 0) {
      from(calls$)
        .pipe(
          mergeMap((call$) => call$, 3),
          toArray(),
          take(1),
        )
        .subscribe(() => {
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        });
    } else {
      this._commonUtils.updateInterceptError(intercepts.toString());
    }
  }

  createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }
}
