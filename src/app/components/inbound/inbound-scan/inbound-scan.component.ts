import { DatePipe, formatDate, NgStyle } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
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

import { SpecialCharacters } from 'src/app/core/enums';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import {
  InboundListResponse,
  InboundScanItemRequest,
} from 'src/app/core/models/inbound/inbound-scan';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { InboundScanService } from 'src/app/core/services/inbound/inbound/inbound-scan.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TableFilterUtilsService } from 'src/app/core/utils/table-filter/table-filter-utils.service';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  FileParseType,
  FileReturn,
  ParsedFileData,
} from '../../shared/file-upload/file-upload.constants';
import { DatePickerComponent } from '../../shared/form/components/date-picker/date-picker.component';
import { Intercept } from '../../shared/intercept';
import { IMAGE_SRC } from '../../shared/shared-constants';
import { AddNewScanComponent } from '../../shared/table/components/add-new-scan/add-new-scan.component';
import { TableHeaderDropdownComponent } from '../../shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '../../shared/table/components/table-search-component/table-search.component';
import { TableTrackingNumberCellComponent } from '../../shared/table/components/table-tracking-number-cell/table-tracking-number-cell.component';
import { TableComponent } from '../../shared/table/components/table/table.component';
import { validateMultipleTrackingFormats } from '../../shared/validators';
import {
  COLUMN_CONFIG,
  ColumnIds,
  ColumnText,
  CONSTS,
  InboundScan,
} from './inbound-scan.constants';

@Component({
  selector: 'app-inbound-scan',
  templateUrl: './inbound-scan.component.html',
  imports: [
    IonRow,
    IonCol,
    AddNewScanComponent,
    TableComponent,
    TableSearchComponent,
    TableHeaderDropdownComponent,
    DatePickerComponent,
    ReactiveFormsModule,
    TableTrackingNumberCellComponent,
    DatePipe,
    NgStyle,
  ],
  styleUrls: ['./inbound-scan.component.scss'],
})
export class InboundScanComponent extends Intercept implements OnInit {
  @ViewChild('childTable') childTable!: TableComponent; // Reference to the child component

  commonUtils = inject(CommonUtils);
  private userService = inject(UserService);

  private readonly _fb = inject(FormBuilder);
  private readonly _inboundScanService = inject(InboundScanService);
  private readonly _tableFilterUtils = inject(TableFilterUtilsService);
  private readonly _commonUtils = inject(CommonUtils);

  readonly ColumnIds = ColumnIds;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = CONSTS;
  readonly tableData = signal<InboundScan[]>([]);
  readonly ColumnText = ColumnText;
  readonly SRC = IMAGE_SRC;
  sortCodeOption: Items[] = [];
  readonly SpecialCharacters = SpecialCharacters;
  readonly PARSE_TYPE = FileParseType;

  // Create column search objects
  createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  // Create admin table columns
  trackingNumberData = this.createTableColumn(ColumnIds.TRACKING_NUMBER);
  sortDate = this.createTableColumn(ColumnIds.SORT_DATE);
  sortCode = this.createTableColumn(ColumnIds.SORT_CODE);

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  dropdownOpen = [false];
  form!: FormGroup;
  groupDataRows = Object.assign(
    {},
    {
      trackingNumber: this._tableFilterUtils.getGroupSpans(
        ['trackingNumber'],
        [],
      ),
    },
  );
  readonly destroy = inject(DestroyRef);

  isFileUpload = false;

  constructor() {
    super();
  }
  /**
   * OnInit Lifecycle hook
   *
   * @memberof InboundScanTableComponent
   */
  ngOnInit(): void {
    this.form = this._fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: [null, Validators.required],
      trackingNumbers: [
        '',
        [
          Validators.compose([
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
          ]),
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
      this.childTable.dataSource.data = [...(this.tableData() || [])];
      this.setSortCodeOption();
    }
    this.form.reset({
      sortDate: new Date(),
    });
  }
  setSortCodeOption() {
    this.sortCodeOption = [];
    this.childTable?.dataSource.data.forEach((item: any) => {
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
      this.childTable?.dataSource,
      [this.sortCode],
    );
  }
  /**
   * Triggers when a dropdown option is checked/unchecked
   *
   * @param {*} $event
   * @param {AdminTableColumn} field
   * @memberof OutboundScanTableComponent
   */
  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.SORT_CODE) {
      this.sortCode.formControl.setValue($event as string);
    }
    this.search();
  }

  addInboundScan(newRecords: FileReturn) {
    this.commonUtils.updateLoadingModal(true);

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
            (i) => i.trackingNumber === request[0].trackingNumber,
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

          this.childTable.dataSource.data = [...(this.tableData() || [])];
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
          this.commonUtils.updateLoadingModal(false);
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        });
    } else {
      this.commonUtils.updateLoadingModal(false);
      this._commonUtils.updateInterceptError(intercepts.toString());
    }
  }
}
