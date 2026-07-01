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
import { RevenueRecoveryAuditRequest } from 'src/app/core/models/reports/reports.model';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { RevenueRecoveryAuditReportsService } from 'src/app/core/services/reports/revenue-recovery-audit/revenue-recovery-audit-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import {
  REPORT_NAME,
  REVENUE_RECOVERY_AUDIT,
} from './revenue-recovery-audit.constants';

@Component({
  selector: 'app-revenue-recovery-audit',
  templateUrl: './revenue-recovery-audit.component.html',
  styleUrls: ['./revenue-recovery-audit.component.scss'],
  standalone: false,
})
export class RevenueRecoveryAuditComponent implements OnInit {
  private readonly _sortCodeService = inject(SortCodeService);

  readonly CONSTS = REVENUE_RECOVERY_AUDIT;
  readonly IMAGES = IMAGE_SRC;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();
  readonly BUTTON_TYPES = BUTTON_TYPES;

  revenueRecoveryAuditForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;

  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<RevenueRecoveryAuditComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private revenueRecoveryAuditReportsService: RevenueRecoveryAuditReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.revenueRecoveryAuditForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof RevenueRecoveryAuditComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * init form with formControl
   *
   * @memberof RevenueRecoveryAuditComponent
   */
  initForm() {
    this.revenueRecoveryAuditForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
    });
  }
  /**
   * set date validation
   *
   * @memberof RevenueRecoveryAuditComponent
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
   * @memberof RevenueRecoveryAuditComponent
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
   * @memberof RevenueRecoveryAuditComponent
   */
  reOpenPopup() {
    this.dialog.open(RevenueRecoveryAuditComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.revenueRecoveryAuditForm,
    });
  }
  getReport() {
    const request: RevenueRecoveryAuditRequest = {
      sortDate: formatDate(
        this.revenueRecoveryAuditForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.revenueRecoveryAuditForm.value.sortCode,
    };

    this.revenueRecoveryAuditReportsService
      .getRevenueRecoveryAuditReport(request)
      .pipe(
        take(1),
        map((data) => {
          const revenueRecoveryAudit =
            data?.response?.revenueRecoveryAudit || [];
          if (revenueRecoveryAudit.length) {
            return this.reportUtils.exportCSVReport(
              revenueRecoveryAudit,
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
