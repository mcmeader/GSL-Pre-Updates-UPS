import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { OutboundExtractRequest } from '@models/reports/reports.model';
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
  EXTRACT_TYPES,
  OUTBOUND_EXTRACT,
  REPORT_NAME,
} from './outbound-extract.constants';

@Component({
  selector: 'app-outbound-extract',
  templateUrl: './outbound-extract.component.html',
  styleUrls: ['./outbound-extract.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormSelectComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class OutboundExtractComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonUtils = inject(CommonUtils);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly dialogRef =
    inject<MatDialogRef<OutboundExtractComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly positionBasedReportsService = inject(
    PositionBasedReportsService,
  );
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = OUTBOUND_EXTRACT;
  readonly EXTRACT_TYPES = EXTRACT_TYPES;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();

  maxDate!: Date;
  minDate!: Date;
  outBoundExtractForm!: FormGroup;

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  initForm() {
    this.outBoundExtractForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
      extractType: [EXTRACT_TYPES[0]?.value],
    });
  }

  setDateValidation() {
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

  onExit() {
    this.commonPopupUtils
      .openWarningModal({
        header: CLOSE_MODAL.HEADER,
        body: CLOSE_MODAL.BODY,
        confirmButtonText: CLOSE_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CLOSE_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.dialogRef.close();
        }
      });
  }

  getReport() {
    const request: OutboundExtractRequest = {
      sortDate: formatDate(
        this.outBoundExtractForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.outBoundExtractForm.value.sortCode,
      extractType: this.outBoundExtractForm.value.extractType,
    };

    this.positionBasedReportsService
      .getOutboundExtractReport(request)
      .pipe(
        take(1),
        map((data) => {
          const outboundExtract = data?.response?.outboundExtract || [];
          if (outboundExtract.length) {
            return this.reportUtils.exportCSVReport(
              outboundExtract,
              REPORT_NAME,
              null,
              null,
              false,
              null,
              true,
            );
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }
}
