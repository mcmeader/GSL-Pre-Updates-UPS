import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import {
  Component,
  DestroyRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, Validators } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { IonButton, IonCol, IonIcon, IonRow } from '@ionic/angular/standalone';
import type {
  CompleteFlexTestRequest,
  CompleteTaskRequest,
  EnhancedInboundScan,
  EnhancedInboundScanRequest,
} from '@models/inbound/enhanced-inbound-scan';
import { POPUP_OPTIONS } from '@models/inbound/enhanced-inbound-scan';
import { UserService } from '@services/admin/user/user.service';
import { EnhancedInboundScanService } from '@services/inbound/enhanced-inbound/enhanced-inbound-scan.service';
import {
  FileParseType,
  FileReturn,
} from '@shared/modal/file-upload/file-upload.constants';
import { commaSeperateTrackingNumber } from '@shared/validators';
import { AddNewScanComponent } from '@table-components/add-new-scan/add-new-scan.component';
import { TableComponent } from '@table-components/table/table.component';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import { map, take } from 'rxjs';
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
    AddNewScanComponent,
    IonButton,
    IonCol,
    IonIcon,
    IonRow,
    TableComponent,
  ],
  templateUrl: './enhanced-inbound-scan.component.html',
  styleUrl: './enhanced-inbound-scan.component.scss',
})
export class EnhancedInboundScanComponent implements OnInit {
  readonly _enhancedInboundScanService = inject(EnhancedInboundScanService);
  private readonly _dialog = inject(MatDialog);
  private readonly _fb = inject(FormBuilder);
  private readonly _tableFilterUtils = inject(TableFilterUtilsService);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);

  readonly childTable = viewChild.required<TableComponent>('childTable');

  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = { ...CONSTS };
  readonly PARSE_TYPE = FileParseType;

  enhancedInboundScanRequest = signal<EnhancedInboundScanRequest>(
    {} as EnhancedInboundScanRequest,
  );

  readonly ColumnIds = ColumnIds;
  form!: FormGroup;
  tableData: EnhancedInboundScan[] = [];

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

  handlePopup(enhancedInboundScan: EnhancedInboundScan): any {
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

  openCompletePopup(enhancedInboundScan: EnhancedInboundScan): void {
    this._dialog
      .open(CompletePopupComponent, {
        width: '20rem',
        disableClose: true,
        data: enhancedInboundScan,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.buttonType === POPUP_OPTIONS.CONFIRM) {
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

  resetState(): void {
    this.tableData = [];
    const childTable = this.childTable();
    if (childTable) {
      childTable.dataSource.data = [...(this.tableData || [])];
    }
    this.form.reset({
      sortDate: new Date(),
    });
  }

  submit(newRecords: FileReturn) {
    const request = newRecords.returnData.map((record) => {
      return {
        trackingNumber: record.map((val) => val.trackingNumber)[0] ?? '',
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

  private openCrossReferencePopup(
    enhancedInboundScan: EnhancedInboundScan,
  ): void {
    this._dialog
      .open(CrossReferenceScanPopupComponent, {
        width: '21.88rem',
        disableClose: true,
        data: enhancedInboundScan,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp && resp?.newTrackingNumber) {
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

  private initForm(): void {
    this.form = this._fb.group({
      sortDate: [new Date(), Validators.required],
      sortCode: [null, Validators.required],
      trackingNumbers: ['', [Validators.required, commaSeperateTrackingNumber]],
    });
  }

  private openFlexTestPopup(enhancedInboundScan: EnhancedInboundScan): void {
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
          this.childTable().dataSource.data = [...(extractResponse || [])];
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
      .subscribe(() => {});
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
}
