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
import type { ExceptionScanRequest } from '@models/reports/reports.model';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { OtherReportsService } from '@services/reports/other/other-reports.service';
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
import { EXCEPTION_SCAN } from './exceptions-scans.constants';

@Component({
  selector: 'app-exceptions-scans',
  templateUrl: './exceptions-scans.component.html',
  styleUrls: ['./exceptions-scans.component.scss'],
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
export class ExceptionsScansComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<ExceptionsScansComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly otherReportsService = inject(OtherReportsService);
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = EXCEPTION_SCAN;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();

  exceptionsScanForm!: FormGroup;
  maxDate!: Date;
  minDate!: Date;

  constructor() {
    if (this.input !== null) {
      this.exceptionsScanForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
    const request: ExceptionScanRequest = {
      sortDate: formatDate(
        this.exceptionsScanForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.exceptionsScanForm.value.sortCode,
    };

    this.otherReportsService
      .getExceptionScansReport(request)
      .pipe(
        take(1),
        map((data) => {
          const exceptionScans = data?.response?.exceptionScans || [];
          if (exceptionScans.length) {
            const orderedKeys = [
              `locationCode`,
              `slic`,
              `userId`,
              `trackingNumber`,
              `scanTime`,
              `reason`,
              `status`,
              `resolution`,
            ];

            const customHeaders = [
              'LOCATION CODE',
              'SLIC',
              'USER ID',
              'TRACKING NUMBER',
              'SCAN TIME',
              'REASON',
              'STATUS',
              'RESOLUTION',
            ];
            return this.reportUtils.exportCSVReport(
              exceptionScans,
              EXCEPTION_SCAN.HEADER,
              null,
              customHeaders,
              true,
              orderedKeys,
            );
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }

  initForm(): void {
    this.exceptionsScanForm = this.fb.group({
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
    this.dialog.open(ExceptionsScansComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.exceptionsScanForm,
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
