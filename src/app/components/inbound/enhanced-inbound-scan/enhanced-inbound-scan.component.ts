import { formatDate } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { IonButton, IonCol, IonIcon, IonRow } from '@ionic/angular/standalone';
import { map, take } from 'rxjs';
import {
  CompleteFlexTestRequest,
  CompleteTaskRequest,
  EnhancedInboundScan,
  EnhancedInboundScanRequest,
  POPUP_OPTIONS,
} from 'src/app/core/models/inbound/enhanced-inbound-scan';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { EnhancedInboundScanService } from 'src/app/core/services/inbound/enhanced-inbound/enhanced-inbound-scan.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TableFilterUtilsService } from 'src/app/core/utils/table-filter/table-filter-utils.service';
import {
  FileParseType,
  FileReturn,
} from '../../shared/file-upload/file-upload.constants';
import { IMAGE_SRC } from '../../shared/shared-constants';
import { AddNewScanComponent } from '../../shared/table/components/add-new-scan/add-new-scan.component';
import { TableComponent } from '../../shared/table/components/table/table.component';
import { commaSeperateTrackingNumber } from '../../shared/validators';
import { CompletePopupComponent } from './complete-popup/complete-popup.component';
import { CrossReferenceScanPopupComponent } from './cross-reference-scan-popup/cross-reference-scan-popup.component';
import {
  COLUMN_CONFIG,
  ColumnIds,
  CONSTS,
} from './enhanced-inbound-scan.constants';
import { FlexTestPopupComponent } from './flex-test-popup/flex-test-popup.component';

@Component({
  selector: 'app-enhanced-inbound-scan',
  imports: [
    IonRow,
    IonCol,
    AddNewScanComponent,
    TableComponent,
    IonButton,
    IonIcon,
  ],
  templateUrl: './enhanced-inbound-scan.component.html',
  styleUrl: './enhanced-inbound-scan.component.scss',
})
export class EnhancedInboundScanComponent implements OnInit {
  readonly destroy = inject(DestroyRef);
  private userService = inject(UserService);

  @ViewChild('childTable') childTable!: TableComponent; // Reference to the child component

  private readonly _fb = inject(FormBuilder);
  private readonly _dialog = inject(MatDialog);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _tableFilterUtils = inject(TableFilterUtilsService);

  readonly _enhancedInboundScanService = inject(EnhancedInboundScanService);
  readonly ColumnIds = ColumnIds;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly SRC = IMAGE_SRC;
  readonly CONST = { ...CONSTS };
  readonly PARSE_TYPE = FileParseType;

  form!: FormGroup;
  tableData: EnhancedInboundScan[] = [];
  groupDataRows = Object.assign(
    {},
    {
      trackingNumber: this._tableFilterUtils.getGroupSpans(
        ['trackingNumber'],
        [],
      ),
    },
  );

  enhancedInboundScanRequest = signal<EnhancedInboundScanRequest>(
    {} as EnhancedInboundScanRequest,
  );

  hasSubmitted = false;

  ngOnInit(): void {
    this.initForm();
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.resetState();
        }),
      )
      .subscribe();
  }

  resetState() {
    this.tableData = [];
    if (this.childTable) {
      this.childTable.dataSource.data = [...(this.tableData || [])];
    }
    this.form.reset({
      sortDate: new Date(),
    });
  }

  openCompletePopup(enhancedInboundScan: EnhancedInboundScan) {
    this._dialog
      .open(CompletePopupComponent, {
        width: '20rem',
        disableClose: true,
        data: enhancedInboundScan,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.buttonType === POPUP_OPTIONS.CONFIRM) {
          this._commonUtils.updateLoadingModal(true);
          this._commonUtils.lockUpdateLoadingModal(true);
          const completeTaskRequest: CompleteTaskRequest = {
            ...this.getActionRequest(enhancedInboundScan),
          };

          this._enhancedInboundScanService
            .completeTask(completeTaskRequest)
            .pipe(take(1))
            .subscribe(() => {
              this.getEnhancedInboundScan(this.enhancedInboundScanRequest());
            });
        }
      });
  }

  handlePopup(enhancedInboundScan: EnhancedInboundScan) {
    if (enhancedInboundScan?.showButton) {
      return this.openCompletePopup(enhancedInboundScan);
    }
    if (enhancedInboundScan?.flexTestRequired) {
      return this.openFlexTestPopup(enhancedInboundScan);
    }
    if (enhancedInboundScan?.trackingNumUpdateReq) {
      return this.openCrossReferencePopup(enhancedInboundScan);
    }
  }

  submit(newRecords: FileReturn) {
    const request = newRecords.returnData.map((record) => {
      return {
        trackingNumber: record.map((val) => val.trackingNumber)[0],
        sortCode: this.form.get('sortCode')?.value,
        sortDate: formatDate(
          this.form.get('sortDate')?.value,
          'yyyy-MM-dd',
          'en-US',
        ),
      };
    });
    const enhancedInboundScanRequest: EnhancedInboundScanRequest = {
      request,
    };
    this.enhancedInboundScanRequest.set(enhancedInboundScanRequest);
    this.getEnhancedInboundScan(this.enhancedInboundScanRequest());
  }

  private openCrossReferencePopup(enhancedInboundScan: EnhancedInboundScan) {
    this._dialog
      .open(CrossReferenceScanPopupComponent, {
        width: '21.88rem',
        disableClose: true,
        data: enhancedInboundScan,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp && resp?.newTrackingNumber) {
          this._commonUtils.updateLoadingModal(true);
          this._commonUtils.lockUpdateLoadingModal(true);
          const completeFlexTestRequest: CompleteFlexTestRequest = {
            ...this.getActionRequest(enhancedInboundScan),
            properties: {
              ...this.getActionRequest(enhancedInboundScan).properties,
              newTrackingNumber: resp?.newTrackingNumber || '',
            },
          };
          this._enhancedInboundScanService
            .newTrackingNumber(completeFlexTestRequest)
            .pipe(
              take(1),
              map(() => {
                this.getEnhancedInboundScan(this.enhancedInboundScanRequest());
              }),
            )
            .subscribe();
        }
      });
  }

  private openFlexTestPopup(enhancedInboundScan: EnhancedInboundScan) {
    this._dialog
      .open(FlexTestPopupComponent, {
        width: '20rem',
        disableClose: true,
        data: enhancedInboundScan,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (
          resp?.buttonType === POPUP_OPTIONS.CONFIRM ||
          resp.buttonType === POPUP_OPTIONS.REJECT
        ) {
          this._commonUtils.updateLoadingModal(true);
          this._commonUtils.lockUpdateLoadingModal(true);

          const completeFlexTestRequest: CompleteFlexTestRequest = {
            ...this.getActionRequest(enhancedInboundScan),
            properties: {
              ...this.getActionRequest(enhancedInboundScan).properties,
              flexTestPassed: resp.buttonType == POPUP_OPTIONS.CONFIRM,
            },
          };
          this._enhancedInboundScanService
            .completeFlexTest(completeFlexTestRequest)
            .pipe(take(1))
            .subscribe(() => {
              this.getEnhancedInboundScan(this.enhancedInboundScanRequest());
            });
        }
      });
  }

  private getEnhancedInboundScan(
    enhancedInboundScanRequest: EnhancedInboundScanRequest,
  ) {
    this.hasSubmitted = true;
    this._enhancedInboundScanService
      .addEnhancedInboundScan(enhancedInboundScanRequest)
      .pipe(
        take(1),
        map((enhancedInboundScanResponse) => {
          const response = enhancedInboundScanResponse?.response.responses;
          const extractResponse = response.map((record, index) => {
            return {
              trackingNumber: record?.request?.trackingNumber,
              sortDate: record?.request?.sortDate,
              sortCode: record?.request?.sortCode,
              status: record?.opsysData?.status,
              reason: record?.opsysData?.reason,
              flex: record?.opsysData?.flex,
              odcStatus: record?.enrichedData?.status || '',
              odcReason: record?.enrichedData?.reason || '',
              odcReasonDescription: record?.enrichedData?.reasonDesc || '',
              resolution: record?.enrichedData?.resolution || '',
              resolutionDescription: record?.enrichedData?.resolutionDesc || '',
              completedBy: record?.enrichedData?.completedBy || '',
              showButton: record?.status?.showButton,
              flexTestRequired: record?.status?.flexTestRequired,
              completed: record?.status?.completed,
              acasHold: record?.status?.acasHold,
              trackingNumUpdateReq: record?.status?.trackingNumUpdateReq,
              index: index,
            };
          });
          this.childTable.dataSource.data = [...(extractResponse || [])];
          this.groupDataRows = {
            ...{
              trackingNumber: this._tableFilterUtils.getGroupSpans(
                ['trackingNumber'],
                extractResponse,
              ),
            },
          };
        }),
      )
      .subscribe(() => {
        this._commonUtils.lockUpdateLoadingModal(false);
        this._commonUtils.updateLoadingModal(false);
      });
  }

  private getActionRequest(
    enhancedInboundScan: EnhancedInboundScan,
  ): CompleteTaskRequest {
    return {
      inboundScan: {
        trackingNumber: enhancedInboundScan.trackingNumber,
        sortCode: enhancedInboundScan.sortCode,
        sortDate: enhancedInboundScan.sortDate,
      },
      properties: {
        index: enhancedInboundScan.index,
        flexTestPassed: enhancedInboundScan?.flexTestRequired || false,
        newTrackingNumber: '',
      },
    };
  }

  private initForm() {
    this.form = this._fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: [null, Validators.required],
      trackingNumbers: ['', [Validators.required, commaSeperateTrackingNumber]],
    });
  }
}
