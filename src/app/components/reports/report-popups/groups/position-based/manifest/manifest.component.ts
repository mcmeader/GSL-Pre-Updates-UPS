import { formatDate } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { ManifestRequest } from 'src/app/core/models/reports/reports.model';
import { PositionBasedReportsService } from 'src/app/core/services/reports/position-based/position-based-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { MANIFEST, REPORT_NAME } from './manifest.constants';

@Component({
  selector: 'app-manifest',
  templateUrl: './manifest.component.html',
  styleUrls: ['./manifest.component.scss'],
  standalone: false,
})
export class ManifestComponent implements OnInit {
  readonly CONSTS = MANIFEST;
  readonly IMAGES = IMAGE_SRC;
  readonly BUTTON_TYPES = BUTTON_TYPES;

  manifestForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;

  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<ManifestComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private positionBasedReportsService: PositionBasedReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.manifestForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof ManifestComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * init form with formControl
   *
   * @memberof ManifestComponent
   */
  initForm() {
    this.manifestForm = this.fb.group({
      sortDate: [new Date()],
    });
  }
  /**
   * set date validation
   *
   * @memberof ManifestComponent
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
   * @memberof ManifestComponent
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
   * @memberof ManifestComponent
   */
  reOpenPopup() {
    this.dialog.open(ManifestComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.manifestForm,
    });
  }

  /**
   * Used to get manifest report
   *
   * @memberof ManifestComponent
   */
  getReport() {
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
}
