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
import type { InboundExtractRequest } from '@models/reports/reports.model';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { InboundReportsService } from '@services/reports/inbound/inbound-reports.service';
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
import { INBOUND_EXTRACT, REPORT_NAME } from './inbound-extract.constants';

@Component({
  selector: 'app-inbound-extract',
  templateUrl: './inbound-extract.component.html',
  styleUrls: ['./inbound-extract.component.scss'],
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
export class InboundExtractComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<InboundExtractComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly inboundReportsService = inject(InboundReportsService);
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = INBOUND_EXTRACT;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();

  inboundExtractForm!: FormGroup;
  maxDate!: Date;
  minDate!: Date;

  constructor() {
    if (this.input !== null) {
      this.inboundExtractForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
    const request: InboundExtractRequest = {
      sortDate: formatDate(
        this.inboundExtractForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.inboundExtractForm.value.sortCode,
    };

    this.inboundReportsService
      .getInboundExtractReport(request)
      .pipe(
        take(1),
        map((data) => {
          const inboundExtract = data?.response?.inboundExtract || [];
          if (inboundExtract.length) {
            return this.reportUtils.exportCSVReport(
              inboundExtract,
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

  initForm(): void {
    this.inboundExtractForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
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
    this.dialog.open(InboundExtractComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.inboundExtractForm,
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
