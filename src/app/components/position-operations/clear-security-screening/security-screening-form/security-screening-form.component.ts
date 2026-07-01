import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import type { ClearSecurityRequest } from '@models/position-operations/clear-security-screening.model';
import { UserService } from '@services/admin/user/user.service';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { ClearSecurityScreeningService } from '@services/position-operations/clear-security-screening/clear-security-screening.service';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import type { IOption } from '@shared/form/form-select/form-select.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { CommonUtils } from '@utils/common/common.utils';
import { DataUtils } from '@utils/data/data.utils';
import { map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { STATUS_OPTIONS } from '../../intercept-summary/intercept-summary.constant';
import {
  COMMON_SCREENING_METHOD_OPTION,
  CONST,
  SCREENING_METHOD_OPTION,
  SCREENING_TYPE_OPTION,
} from './security-screening-form.constant';

@Component({
  selector: 'app-security-screening-form',
  templateUrl: './security-screening-form.component.html',
  styleUrl: './security-screening-form.component.scss',
  imports: [
    FormCheckboxComponent,
    FormDatePickerComponent,
    FormSelectComponent,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonRow,
    ReactiveFormsModule,
  ],
})
export class SecurityScreeningFormComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly _clearSecurityScreeningService = inject(
    ClearSecurityScreeningService,
  );
  private readonly _data = inject(DataUtils);
  private readonly _fb = inject(FormBuilder);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);

  readonly COMMON_SCREENING_METHOD_OPTION = COMMON_SCREENING_METHOD_OPTION;
  readonly CONST = CONST;
  readonly SCREENING_METHOD_OPTION = SCREENING_METHOD_OPTION;
  readonly SCREENING_TYPE_OPTION = SCREENING_TYPE_OPTION;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;

  securityScreeningForm!: FormGroup;
  commodityVerificationOption: IOption[] = [];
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
  securityScreeningMethodsOption: IOption[] = [];
  sortCodeOption: IOption[] = [];

  ngOnInit(): void {
    this.getSortCodes();
    this.getSecurityScreeningMethods();
    this.getCommodityVerification();
    this.initForm();
    this.formValueChanges();
    this.subscribes();

    this.securityScreeningForm.valueChanges
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        console.log('ss', val, this.securityScreeningForm.value);
      });
  }

  addDataToTable(): void {
    const screeningTypeValue = this.securityScreeningForm.value.screeningType;
    const screeningType = SCREENING_TYPE_OPTION.find(
      (o) => o.value === screeningTypeValue,
    )?.label;
    const screeningFormValue = {
      ...this.securityScreeningForm.value,
      screeningType,
    };
    const formData = { newSecurityScreen: screeningFormValue };
    this._data.newSecurityScreen$.next(formData);
    const formValue = this.securityScreeningForm.value;
    if (formValue) {
      this.securityScreeningForm.reset({
        screeningType: screeningTypeValue,
        screeningMethod: null,
        screenerID: this.securityScreeningForm.value.screenerID,
        sortCode: this.securityScreeningForm.value.sortCode,
        sortDate: this.securityScreeningForm.value.sortDate,
      });
      this.securityScreeningForm.markAsPristine();
      this.securityScreeningForm.markAsDirty();
      this.securityScreeningForm.markAsUntouched();
    }
  }

  formValueChanges(): void {
    this.securityScreeningForm
      .get('screeningType')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((screeningType) => {
        const isScreenTypeOne = screeningType === '04';
        if (isScreenTypeOne) {
          this.getFormControl('secondaryScreening')?.enable();
        } else {
          this.getFormControl('secondaryScreening')?.reset(false);
          this.getFormControl('secondaryScreening')?.disable();
        }
        const isCommonVerif = screeningType === '15';
        if (isCommonVerif) {
          this.getFormControl('screeningMethod')?.patchValue(null);
        }
      });
  }

  getFormControl(field: string): any {
    return this.securityScreeningForm.get(field);
  }

  initForm(): void {
    this.securityScreeningForm = this._fb.group({
      screeningType: [SCREENING_TYPE_OPTION[0]?.value, [Validators.required]],
      screeningMethod: [null, [Validators.required]],
      screenerID: ['', [Validators.required, Validators.maxLength(36)]],
      trackingNumber: ['', [Validators.required, Validators.maxLength(18)]],
      secondaryScreening: [{ value: false }],
      sortDate: [new Date(), [Validators.required]],
      sortCode: [null, [Validators.required]],
    });
  }

  resetForm(): void {
    this.securityScreeningForm.reset({
      screeningType: SCREENING_TYPE_OPTION[0]?.value,
      screeningMethod: null,
      screenerID: '',
      sortCode: this.sortCodeOption?.[0]?.value,
      sortDate: new Date(),
      secondaryScreening: false,
    });
  }

  submit(): void {
    const formData = this.securityScreeningForm.value;

    const clearSecurityRequest: ClearSecurityRequest = {
      ...this.securityScreeningForm.value,
      sortDate: formatDate(formData.sortDate, 'yyyy-MM-dd', 'en-US'),
    };

    const isCommodityScreening = formData.screeningType === '15';
    this.submitClearRequest(clearSecurityRequest, isCommodityScreening);
  }

  submitClearRequest(
    request: ClearSecurityRequest,
    isCommodity: boolean,
  ): void {
    const serviceCall = isCommodity
      ? this._clearSecurityScreeningService.submitClearCommodity(request)
      : this._clearSecurityScreeningService.submitClearSecurity(request);

    serviceCall
      .pipe(
        take(1),
        map((response) => {
          if (response.code == 200) {
            this.addDataToTable();
          }
        }),
      )
      .subscribe();
  }

  subscribes(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.resetForm();
        }),
      )
      .subscribe();
  }

  private getCommodityVerification(): void {
    this._clearSecurityScreeningService
      .getCommodityVerification()
      .pipe(
        take(1),
        map((commodityVerificationResponse) => {
          if (commodityVerificationResponse?.response?.methods?.length > 0) {
            this.commodityVerificationOption = (
              commodityVerificationResponse?.response?.methods || []
            ).map((method) => ({
              label: `${method.code}: ${method.shortText}`,
              value: method.code,
            }));
          } else {
            this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
          }
        }),
      )
      .subscribe();
  }

  private getSecurityScreeningMethods(): void {
    this._clearSecurityScreeningService
      .getSecurityScreeningMethods()
      .pipe(
        take(1),
        map((securityScreeningResponse) => {
          if (securityScreeningResponse?.response?.methods?.length > 0) {
            this.securityScreeningMethodsOption = (
              securityScreeningResponse?.response?.methods || []
            ).map((method) => ({
              label: `${method.code}: ${method.shortText}`,
              value: method.code,
            }));
          } else {
            this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
          }
        }),
      )
      .subscribe();
  }

  private getSortCodes(): void {
    this._sortCodeService
      .getSortCodes()
      .pipe(
        take(1),
        map((sortCodeResponse) => {
          if (sortCodeResponse?.response?.sortCodes?.length > 0) {
            this.sortCodeOption = (
              sortCodeResponse?.response?.sortCodes || []
            ).map((sortCode) => ({
              label: sortCode.sorttype,
              value: sortCode.sorttype,
            }));
          } else {
            this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
          }
        }),
      )
      .subscribe();
  }
}
