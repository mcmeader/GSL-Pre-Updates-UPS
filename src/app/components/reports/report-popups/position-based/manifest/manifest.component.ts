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
import type { ManifestRequest } from '@models/reports/reports.model';
import { PositionBasedReportsService } from '@services/reports/position-based/position-based-reports.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { MANIFEST, REPORT_NAME } from './manifest.constants';

@Component({
  selector: 'app-manifest',
  templateUrl: './manifest.component.html',
  styleUrls: ['./manifest.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormsModule,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class ManifestComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<ManifestComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly positionBasedReportsService = inject(
    PositionBasedReportsService,
  );
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = MANIFEST;

  manifestForm!: FormGroup;
  maxDate!: Date;
  minDate!: Date;

  constructor() {
    if (this.input !== null) {
      this.manifestForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
    const request: ManifestRequest = {
      sortDate: formatDate(
        this.manifestForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
    };
    this.positionBasedReportsService
      .getManifestReport(request)
      .pipe(
        take(1),
        map((data) => {
          const manifest = data?.response?.manifest || [];
          if (manifest.length) {
            return this.reportUtils.exportCSVReport(
              manifest,
              REPORT_NAME,
              null,
              null,
              false,
            );
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }

  initForm(): void {
    this.manifestForm = this.fb.group({
      sortDate: [new Date()],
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
    this.dialog.open(ManifestComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.manifestForm,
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
