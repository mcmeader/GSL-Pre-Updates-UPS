import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { RevenueRecoveryAuditRequest } from '@models/reports/reports.model';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { RevenueRecoveryAuditReportsService } from '@services/reports/revenue-recovery-audit/revenue-recovery-audit-reports.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { sortCodeAllOption } from '../../../reports.constants';
import {
  REPORT_NAME,
  REVENUE_RECOVERY_AUDIT,
} from './revenue-recovery-audit.constants';

@Component({
  selector: 'app-revenue-recovery-audit',
  templateUrl: './revenue-recovery-audit.component.html',
  styleUrls: ['./revenue-recovery-audit.component.scss'],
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
export class RevenueRecoveryAuditComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialogRef =
    inject<MatDialogRef<RevenueRecoveryAuditComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly reportUtils = inject(ReportsUtils);
  private readonly revenueRecoveryAuditReportsService = inject(
    RevenueRecoveryAuditReportsService,
  );

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = REVENUE_RECOVERY_AUDIT;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();

  maxDate!: Date;
  minDate!: Date;
  revenueRecoveryAuditForm!: FormGroup;

  constructor() {
    if (this.input !== null) {
      this.revenueRecoveryAuditForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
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

  initForm(): void {
    this.revenueRecoveryAuditForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
    });
  }

  onExit(): void {
    this.commonPopupUtils.openExitModal(this.revenueRecoveryAuditForm.dirty);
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
