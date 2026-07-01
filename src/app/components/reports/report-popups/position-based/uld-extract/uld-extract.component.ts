import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { UserAdmin } from '@models/admin/user-admin.model';
import type {
  EquipmentNumRequest,
  UldExtractRequest,
} from '@models/reports/reports.model';
import { UserService } from '@services/admin/user/user.service';
import { PositionBasedReportsService } from '@services/reports/position-based/position-based-reports.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import type { IOption } from '@shared/form/form-select/form-select.model';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { EQUIPMENT_NUMBERS, ULD_EXTRACT } from './uld-extract.constants';

@Component({
  selector: 'app-uld-extract',
  templateUrl: './uld-extract.component.html',
  styleUrl: './uld-extract.component.scss',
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
export class UldExtractComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<UldExtractComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly positionBasedReportsService = inject(
    PositionBasedReportsService,
  );
  private readonly reportUtils = inject(ReportsUtils);
  private readonly userService = inject(UserService);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = ULD_EXTRACT;
  readonly EQUIPMENT_NUMBERS = EQUIPMENT_NUMBERS;

  currentUser!: UserAdmin;
  maxDate!: Date;
  minDate!: Date;
  uldExtractForm!: FormGroup;
  equipmentNumbers: IOption[] = [];

  constructor() {
    if (this.input !== null) {
      this.uldExtractForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
    this.getCurrentUser();
    this.getEquipmentNumber();
  }

  getCurrentUser(): void {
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

  getEquipmentNumber(): void {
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

  getReport(): void {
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
          if (report.length > 0 && report[0]) {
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

  initForm(): void {
    this.uldExtractForm = this.fb.group({
      sortDate: [new Date()],
      equipmentNumber: ['', Validators.required],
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
    this.dialog.open(UldExtractComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.uldExtractForm,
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
