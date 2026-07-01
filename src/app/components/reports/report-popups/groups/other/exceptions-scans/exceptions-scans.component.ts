import { formatDate } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { sortCodeAllOption } from 'src/app/components/reports/reports.constants';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { ExceptionScanRequest } from 'src/app/core/models/reports/reports.model';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { EXCEPTION_SCAN } from './exceptions-scans.constants';

@Component({
  selector: 'app-exceptions-scans',
  templateUrl: './exceptions-scans.component.html',
  styleUrls: ['./exceptions-scans.component.scss'],
  standalone: false,
})
export class ExceptionsScansComponent implements OnInit {
  private readonly _sortCodeService = inject(SortCodeService);

  readonly CONSTS = EXCEPTION_SCAN;
  readonly IMAGES = IMAGE_SRC;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();
  readonly BUTTON_TYPES = BUTTON_TYPES;

  exceptionsScanForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;
  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<ExceptionsScansComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private otherReportsService: OtherReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.exceptionsScanForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof ExceptionsScansComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * init form with formControl
   *
   * @memberof ExceptionsScansComponent
   */
  initForm() {
    this.exceptionsScanForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
    });
  }
  /**
   * set date validation
   *
   * @memberof ExceptionsScansComponent
   */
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
  /**
   * Used to open close window popup
   *
   * @memberof ExceptionsScansComponent
   */
  onExit() {
    this.dialogRef.close();
    this.commonUtils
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
  /**
   * Used to reopen popup when reject button clicked
   *
   * @memberof ExceptionsScansComponent
   */
  reOpenPopup() {
    this.dialog.open(ExceptionsScansComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.exceptionsScanForm,
    });
  }
  /**
   * Used to get outbound scan report
   *
   * @memberof OutboundScanComponent
   */
  getReport() {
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
}
