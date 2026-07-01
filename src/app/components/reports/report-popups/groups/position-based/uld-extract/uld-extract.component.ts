import { formatDate } from '@angular/common';
import { Component, DestroyRef, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.model';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserAdmin } from 'src/app/core/models/admin/user-admin.model';
import {
  EquipmentNumRequest,
  UldExtractRequest,
} from 'src/app/core/models/reports/reports.model';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { PositionBasedReportsService } from 'src/app/core/services/reports/position-based/position-based-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { EQUIPMENT_NUMBERS, ULD_EXTRACT } from './uld-extract.constants';

@Component({
  selector: 'app-uld-extract',
  templateUrl: './uld-extract.component.html',
  styleUrl: './uld-extract.component.scss',
  standalone: false,
})
export class UldExtractComponent implements OnInit {
  private destroy = inject(DestroyRef);
  private userService = inject(UserService);

  readonly CONSTS = ULD_EXTRACT;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly EQUIPMENT_NUMBERS = EQUIPMENT_NUMBERS;
  readonly IMAGES = IMAGE_SRC;

  uldExtractForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;
  equipmentNumbers: IOption[] = [];
  currentUser!: UserAdmin;

  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<UldExtractComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private positionBasedReportsService: PositionBasedReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.uldExtractForm = this.input;
    }
  }

  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof UldExtractComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
    this.getCurrentUser();
    this.getEquipmentNumber();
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
   * get current user
   *
   * @memberof UldExtractComponent
   */
  getCurrentUser() {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((user) => {
          this.currentUser = user;
        }),
      )
      .subscribe();
  }

  /**
   * init form with formControl
   *
   * @memberof UldExtractComponent
   */
  initForm() {
    this.uldExtractForm = this.fb.group({
      sortDate: [new Date()],
      equipmentNumber: ['', Validators.required],
    });
  }

  /**
   * Used to open close window popup
   *
   * @memberof UldExtractComponent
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
   * @memberof UldExtractComponent
   */
  reOpenPopup() {
    this.dialog.open(UldExtractComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.uldExtractForm,
    });
  }

  /**
   * Used to get Uld extract report
   *
   * @memberof UldExtractComponent
   */
  getReport() {
    const request: UldExtractRequest = {
      location: this.currentUser?.locationCode || '',
      sortDate: formatDate(
        this.uldExtractForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      equipNumber: this.uldExtractForm.value.equipmentNumber,
    };
    this.positionBasedReportsService
      .getUldExtractReport(request)
      .pipe(
        take(1),
        map((data) => {
          const report = data?.response?.report || [];
          if (report.length) {
            const firstRow = report[0];
            const uldExtractReportData = report.map((item) => ({
              ...item,
              count: '',
            }));
            const footerRow = Object.keys(firstRow).map(() => '');

            const summaryCounts = [[], [...footerRow, `${report.length}`]];
            return this.reportUtils.exportCSVReport(
              uldExtractReportData,
              ULD_EXTRACT.HEADER,
              summaryCounts,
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

  /**
   * Used to get Equipment Number
   *
   * @memberof UldExtractComponent
   */
  getEquipmentNumber() {
    const request: EquipmentNumRequest = {
      sortDate: formatDate(
        this.uldExtractForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
    };
    this.positionBasedReportsService
      .getEquipmentNumber(request)
      .pipe(
        take(1),
        map((data) => {
          const nums = data?.response?.nums || [];
          if (nums.length) {
            this.equipmentNumbers = nums.map((num) => {
              return { label: num, value: num };
            });
          }
        }),
      )
      .subscribe();
  }
  /**
   * on destroy life cycle hook
   *
   * @memberof UldExtractComponent
   */
}
