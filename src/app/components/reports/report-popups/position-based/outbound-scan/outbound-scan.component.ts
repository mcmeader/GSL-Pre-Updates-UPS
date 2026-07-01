import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { OutboundScanRequest } from '@models/reports/reports.model';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { PositionBasedReportsService } from '@services/reports/position-based/position-based-reports.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { sortCodeAllOption } from '../../../reports.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import {
  OUTBOUND_SCAN,
  REPORT_NAME,
  REPORT_TYPES,
} from './outbound-scan.constants';

@Component({
  selector: 'app-outbound-scan',
  templateUrl: './outbound-scan.component.html',
  styleUrls: ['./outbound-scan.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormSelectComponent,
    FormsModule,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class OutboundScanComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<OutboundScanComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly positionBasedReportsService = inject(
    PositionBasedReportsService,
  );
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = OUTBOUND_SCAN;
  readonly REPORT_TYPES = REPORT_TYPES;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();

  maxDate!: Date;
  minDate!: Date;
  outboundScanForm!: FormGroup;

  constructor() {
    if (this.input !== null) {
      this.outboundScanForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
    const request: OutboundScanRequest = {
      localDate: formatDate(
        this.outboundScanForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.outboundScanForm.value.sortCode,
      pkgscans: this.outboundScanForm.value.reportType,
    };

    this.positionBasedReportsService
      .getOutboundScanReport(request)
      .pipe(
        take(1),
        map((data) => {
          const outboundScan = data?.response?.outboundScan || [];
          if (outboundScan.length) {
            return this.reportUtils.exportCSVReport(outboundScan, REPORT_NAME);
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }

  initForm(): void {
    this.outboundScanForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
      reportType: [REPORT_TYPES[0]?.value],
    });
  }

  onExit(): void {
    this.dialogRef.close();
    this.commonPopupUtils
      .openWarningModal({
        header: CLOSE_MODAL.HEADER,
        body: CLOSE_MODAL.BODY,
        confirmButtonText: CLOSE_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CLOSE_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.REJECT) {
          this.reOpenPopup();
        }
      });
  }

  reOpenPopup(): void {
    this.dialog.open(OutboundScanComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.outboundScanForm,
    });
  }

  setDateValidation(): void {
    const currDate = new Date();
    this.minDate = new Date(
      currDate.getFullYear(),
      currDate.getMonth(),
      currDate.getDate() - 4,
    );
    this.maxDate = new Date(
      currDate.getFullYear(),
      currDate.getMonth(),
      currDate.getDate() + 3,
    );
  }
}
