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
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { DataUtils } from '@utils/data/data.utils';
import {
  COMMON_SCREENING_METHOD_OPTION,
  CONST,
  SCREENING_METHOD_OPTION,
  SCREENING_TYPE_OPTION,
  SORT_CODE_OPTION,
} from './new-security-screening-modal.constant';

@Component({
  selector: 'app-new-security-screening-modal',
  templateUrl: './new-security-screening-modal.component.html',
  styleUrls: ['./new-security-screening-modal.component.scss'],
  imports: [
    FormCheckboxComponent,
    FormDatePickerComponent,
    FormSelectComponent,
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class NewSecurityScreeningModalComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  readonly data = inject(MAT_DIALOG_DATA);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly dataUtils = inject(DataUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<NewSecurityScreeningModalComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);

  readonly COMMON_SCREENING_METHOD_OPTION = COMMON_SCREENING_METHOD_OPTION;
  readonly CONST = {
    ...CONST,
  };
  readonly SCREENING_METHOD_OPTION = SCREENING_METHOD_OPTION;
  readonly SCREENING_TYPE_OPTION = SCREENING_TYPE_OPTION;
  readonly SORT_CODE_OPTION = SORT_CODE_OPTION;
  readonly SPECIAL_CHARS = SpecialCharacters;

  newSecurityScreeningForm!: FormGroup;
  currentDate: Date = new Date();
  maxDate: Date = new Date(
    this.currentDate.getFullYear(),
    this.currentDate.getMonth(),
    this.currentDate.getDate() + 3,
  );
  minDate: Date = new Date(
    this.currentDate.getFullYear(),
    this.currentDate.getMonth(),
    this.currentDate.getDate() - 1,
  );

  ngOnInit(): void {
    this.initForm();
    this.formValueChanges();
    this.setFormValue();
  }

  clearFormValue(): void {
    const fieldListAndValue = [
      { key: 'screenerID', value: '' },
      { key: 'trackingNumber', value: '' },
      { key: 'secondaryScreening', value: false },
      { key: 'secondaryScreeningMethod', value: null },
      { key: 'sortDate', value: new Date() },
      { key: 'sortCode', value: null },
    ];
    fieldListAndValue.forEach((item) => {
      this.getFormControl(item.key)?.setValue(item.value);
    });
  }

  formValueChanges(): void {
    this.newSecurityScreeningForm
      .get('screeningType')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((screeningType) => {
        const isScreenTypeTwo = screeningType === 'SEC SCR 1';

        if (isScreenTypeTwo) {
          this.getFormControl('secondaryScreening')?.enable();
        } else {
          this.getFormControl('secondaryScreening')?.reset(false);
          this.getFormControl('secondaryScreening')?.disable();
        }
        const isCommonVerif = screeningType === 'COMM VERIF';
        if (isCommonVerif) {
          this.getFormControl('screeningMethod')?.patchValue(null);
        }
      });
    this.newSecurityScreeningForm
      .get('secondaryScreening')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((isChecked) => {
        if (isChecked) {
          this.getFormControl('secondaryScreeningMethod')?.enable();
        } else {
          this.getFormControl('secondaryScreeningMethod')?.disable();
        }
      });
  }

  getFormControl(field: string): any {
    return this.newSecurityScreeningForm.get(field);
  }

  initForm(): void {
    this.newSecurityScreeningForm = this.fb.group({
      screeningType: [null, [Validators.required]],
      screeningMethod: [null, [Validators.required]],
      screenerID: ['', [Validators.required, Validators.maxLength(36)]],
      trackingNumber: ['', [Validators.required, Validators.maxLength(18)]],
      secondaryScreening: [false],
      secondaryScreeningMethod: [null, [Validators.required]],
      sortDate: [new Date(), [Validators.required]],
      sortCode: [null, [Validators.required]],
    });
    this.newSecurityScreeningForm.get('secondaryScreeningMethod')?.disable();
  }

  reOpenNewSecurityScreenModal(): void {
    this.dialog
      .open(NewSecurityScreeningModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: this.newSecurityScreeningForm.value,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp && resp?.newSecuirtyScreen) {
          this.dataUtils.newSecurityScreen$.next(resp);
        }
      });
  }

  setFormValue(): void {
    if (this.data) {
      this.newSecurityScreeningForm.patchValue(this.data);
    }
  }

  showWarningDialog(isCancelModal = false): void {
    this.dialogRef.close();
    this.commonPopupUtils
      .openWarningModal({
        header: isCancelModal ? CONST.CANCEL_MODAL : CONST.CLOSE_MODAL,
        body: CONST.BODY,
        confirmButtonText: CONST.CONFIRM_BUTTON,
        rejectButtonText: CONST.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.REJECT) {
          this.reOpenNewSecurityScreenModal();
        }
      });
  }

  submitForm(): void {
    const formValue = this.newSecurityScreeningForm.value;
    this.dialogRef.close({ newSecuirtyScreen: formValue });
  }
}
