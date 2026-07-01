import { COMMA, ENTER } from '@angular/cdk/keycodes';
import {
  ChangeDetectorRef,
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { finalize, forkJoin, map, of, switchMap, take } from 'rxjs';
import { DropdownPosition } from 'src/app/components/shared/form/components/form-select/form-select.constants';
import {
  IMAGE_SRC,
  VALIDATION_MESSAGE,
} from 'src/app/components/shared/shared-constants';
import { SpecialCharacters } from 'src/app/core/enums';
import { CurrentLocation, UserAdmin } from 'src/app/core/models/admin';
import {
  Address,
  AddToBatchResponseBody,
  FormTrackingNumber,
  GetExceptionResolutions,
  GetExceptionStatuses,
  ValidateSubmitRequestBody,
  ValidateSubmitResponse,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  COMMON_CONSTS,
  DropdownOptions,
  FormStep,
} from '../../../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../../../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION, CONSTS } from '../../exceptions-form.constants';
import { RADIO_VALUES, ERROR_MESSAGES } from './exception-entry.constants';

@Component({
  selector: 'app-exception-entry',
  templateUrl: './exception-entry.component.html',
  styleUrls: ['./exception-entry.component.scss'],
  standalone: false,
})
export class ExceptionEntryComponent implements OnInit {
  @Input({ required: true }) addExceptionsForm!: FormGroup;
  @Input({ required: true }) currentUser!: UserAdmin;
  @Input({ required: true }) currentLocation!: CurrentLocation;
  @Input({ required: true }) showAdditionalInfo!: boolean;
  @Input() isNextButton = false;
  @Output() buttonClick = new EventEmitter();
  @Output() updateNextStep = new EventEmitter();

  destroy = inject(DestroyRef);
  private locationService = inject(LocationService);

  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS };
  readonly ERROR_CONSTANTS = VALIDATION_MESSAGE;
  readonly IMAGES = IMAGE_SRC;
  readonly separatorKeysCodes = [ENTER, COMMA] as const;
  readonly SpecialCharacters = SpecialCharacters;
  readonly ButtonAction = BUTTON_ACTION;
  readonly RadioValues = RADIO_VALUES;
  readonly dropdownPosition = DropdownPosition;

  eventTypeOptions: DropdownOptions[] = [];
  reasonOptions: DropdownOptions[] = [];
  statusOptions: DropdownOptions[] = [];
  resolutionOptions: DropdownOptions[] = [];

  nextStep!: FormStep;

  selectedEvent = '';
  selectedReason = '';

  currDate = new Date();
  minDate: Date = new Date(
    this.currDate.getFullYear(),
    this.currDate.getMonth(),
    this.currDate.getDate() + 1,
  );
  maxDay: Date = new Date(
    this.minDate.getFullYear(),
    this.minDate.getMonth(),
    this.minDate.getDate() + 29,
  );

  isFormClear = false;

  constructor(
    public readonly commonUtils: CommonUtils,
    private readonly commonExceptionUtils: CommonExceptionsUtils,
    private readonly exceptionsService: ExceptionsScreenService,
    private readonly _cdr: ChangeDetectorRef,
  ) {}

  ngOnInit() {
    // If form has been touched or changed, then set all selected options and open all fields
    if (!this.addExceptionsForm.pristine) {
      this.reloadFormValues();
    } else {
      this.getEventTypes().pipe(takeUntilDestroyed(this.destroy)).subscribe();
    }
  }

  // When select value in first dropdown fetch data for second dropdown
  updateEventType(eventCode: string): void {
    this.clearFutureDate();
    this.reasonOptions = [];
    // Clear all other selected dropdowns if changing event type if entered tracking nums
    this.clearReasonStatusDropdowns();
    this.getReasons(eventCode).pipe(take(1)).subscribe();
  }

  // When select value in second dropdown enable radio buttons
  updateReason(reasonCode: string): void {
    this.clearFutureDate();
    this.statusOptions = [];
    this.resolutionOptions = [];

    if (this.selectedReason !== reasonCode) {
      // Clear all other selected dropdowns if changing event type
      this.clearStatusDropdowns();
      this.getStatusResolution(reasonCode).subscribe();
    }
  }

  // After select radio button reset select/resolution dropdown and hide additional info
  updateStatusResolutionRadio() {
    this.clearFutureDate();
    this.resetField('select');
    this.showAdditionalInfo = false;
  }

  // After choosing select/resolution value
  updateStatusResolution() {
    this.clearFutureDate();
    this.showAdditionalInfo = true;
    this.getSubmitDestination().pipe(take(1)).subscribe();
  }

  // Click next/submit button
  clickButton(action: BUTTON_ACTION) {
    this.buttonClick.emit(action);
  }

  clearReasonStatusDropdowns() {
    this.resetField('reason');
    this.resetField('type');
    this.resetField('select');
    this.clearFutureDate();
    this.showAdditionalInfo = false;
  }

  clearStatusDropdowns() {
    this.resetField('type');
    this.resetField('select');
    this.clearFutureDate();
    this.showAdditionalInfo = false;
  }

  clearFutureDate() {
    // Clear Future Date if it is there on any update of a dropdown or radio button
    if (this.addExceptionsForm.contains('selectedFutureDate')) {
      this.addExceptionsForm.removeControl('selectedFutureDate');
    }
  }

  // Gets which screen to see next when clicking submit/next button
  getSubmitDestination() {
    const type = this.addExceptionsForm.get('type')?.value;
    const select = this.addExceptionsForm.get('select')?.value;

    const body = {
      eventType: this.addExceptionsForm
        .get('eventType')
        ?.value?.split('-')[0]
        ?.trim(),
      reason: this.addExceptionsForm
        .get('reason')
        ?.value?.split('-')[0]
        ?.trim(),
    } as ValidateSubmitRequestBody;

    if (type === RADIO_VALUES.STATUS) {
      body.status = select?.split('-')[0]?.trim() ?? select;
    } else if (type === RADIO_VALUES.RESOLUTION) {
      body.resolution = select?.split('-')[0]?.trim() ?? select;
    }

    this.clearFutureDate();
    return this.exceptionsService
      .getValidateSubmit(this.currentUser?.location, body)
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((data: ValidateSubmitResponse) => {
          // Set the flag values from the BE response
          this.addExceptionsForm
            .get('showFutureDate')
            ?.setValue(data?.response?.showFutureDate);
          this.addExceptionsForm
            .get('showAddressCorrScreen')
            ?.setValue(data?.response?.showAddressCorrScreen);
          this.addExceptionsForm
            .get('showRTSAddInfoScreen')
            ?.setValue(data?.response?.showRTSAddInfoScreen);
          // Check responses and show future date if required
          if (data?.response?.showFutureDate) {
            this.addExceptionsForm.addControl(
              'selectedFutureDate',
              new FormControl(
                this.addExceptionsForm.get('filledFutureDate')?.value ?? '',
                Validators.required,
              ),
            );
          }
          this.addExceptionsForm.updateValueAndValidity();
          this.updateNextStep.emit();
        }),
      );
  }

  addToBatch($event: AddToBatchResponseBody) {
    // Check if need to disable any fields
    this.disableDropdowns($event);

    // If value is intercept OR is already showing additional info, then show additional info
    this.showAdditionalInfo =
      this.showAdditionalInfo ||
      ($event.status !== '' && $event.status !== undefined) ||
      ($event.resolution !== '' && $event.resolution !== undefined);

    // Prevent any of the subscribes from cancelling the loading modal until everything is done
    this.commonUtils.lockUpdateLoadingModal(true);

    this.updateAdditionalInfo($event);
    this.updateDropdownValues($event);

    this.updateTrackingNumberBannerError();
  }

  removeBatch() {
    // If any values have been auto-filled in and a tracking number
    // was removed, then clear everything else
    if (
      this.addExceptionsForm.get('trackingNumbers')?.disabled ||
      this.addExceptionsForm.get('eventType')?.disabled ||
      this.addExceptionsForm.get('reason')?.disabled ||
      this.addExceptionsForm.get('select')?.disabled
    ) {
      this.addExceptionsForm.get('trackingNumbers')?.enable();
      this.resetField('eventType');
      this.resetField('reason');
      this.resetField('select');
      this.resetField('type');

      this.addExceptionsForm.get('originalCustomer')?.reset();
      this.addExceptionsForm.get('newCustomer')?.reset();
      this.showAdditionalInfo = false;
      this.clearFutureDate();
    }
    this.addExceptionsForm.get('trackingNumbers')?.enable();

    // If there are no chips and no input text, mark form pristine
    // so the Clear Text button disables.
    this.markFormPristineIfEmpty();

    this.updateTrackingNumberBannerError();
  }

  clearInputs() {
    // Reset all exception entry variables
    this.isFormClear = true;
    this.showAdditionalInfo = false;
    this.selectedEvent = '';
    this.selectedReason = '';
    //
    this.addExceptionsForm = this.commonExceptionUtils.initializeForm(
      this.currentLocation,
    );
    const timeOut = setTimeout(() => {
      this.isFormClear = false;
      clearTimeout(timeOut);
    }, 0);
    this._cdr.detectChanges();
  }

  get selectPlaceholder() {
    let placeholder = '';

    if (this.addExceptionsForm.get('type')?.value === RADIO_VALUES.STATUS) {
      placeholder = this.CONSTANTS.SELECT_STATUS;
    } else if (
      this.addExceptionsForm.get('type')?.value === RADIO_VALUES.RESOLUTION
    ) {
      placeholder = this.CONSTANTS.SELECT_RESOLUTION;
    } else {
      placeholder = this.CONSTANTS.SELECT;
    }
    return placeholder;
  }

  get optionValues() {
    if (this.addExceptionsForm.get('type')?.value === RADIO_VALUES.STATUS) {
      return this.statusOptions;
    } else if (
      this.addExceptionsForm.get('type')?.value === RADIO_VALUES.RESOLUTION
    ) {
      return this.resolutionOptions;
    } else {
      return [];
    }
  }

  get trackingNumberList() {
    return this.addExceptionsForm.get('trackingNumbers')
      ?.value as FormTrackingNumber[];
  }

  get disableSubmitButton() {
    const hasTrackingNumberErrors =
      this.addExceptionsForm.get('trackingNumbers')?.errors != null;
    return (
      !this.showAdditionalInfo ||
      this.addExceptionsForm.invalid ||
      hasTrackingNumberErrors ||
      this.trackingNumberList.length === 0
    );
  }

  get currentTrackingNumber() {
    return this.addExceptionsForm.get('currentTrackingNumber') as FormControl;
  }

  private clearAllDropdowns() {
    this.resetField('eventType', false);
    this.resetField('reason', false);
    this.resetField('type', false);
    this.resetField('select', false);
    this.clearFutureDate();
    this.showAdditionalInfo = false;
  }

  private reloadFormValues() {
    const etype = this.addExceptionsForm.controls['eventType'];
    const reason = this.addExceptionsForm.controls['reason'];
    this.currentTrackingNumber?.reset();
    this.commonUtils.updateLoadingModal(true);
    this.commonUtils.lockUpdateLoadingModal(true);

    forkJoin([
      this.getEventTypes(),
      this.getReasons(etype.value),
      this.getStatusResolution(reason.value),
    ])
      .pipe(take(1))
      .subscribe(() => {
        this.commonUtils.updateLoadingModal(false);
        this.commonUtils.lockUpdateLoadingModal(false);
        this.showAdditionalInfo = true;
        this.getSubmitDestination()
          .pipe(takeUntilDestroyed(this.destroy))
          .subscribe();
      });
  }

  private getEventTypes(selectedCode = '') {
    return this.exceptionsService.getExceptionEventTypes().pipe(
      map((getTypes) => {
        this.eventTypeOptions = [];
        const eventTypes = getTypes?.response?.eventTypes || [];
        this.eventTypeOptions = eventTypes.map((etype) => {
          return {
            label: etype.eventType,
            value: etype.eventType,
          };
        });
        this.eventTypeOptions.sort((a, b) => a.label.localeCompare(b.label));
        const eventCode = this.eventTypeOptions[0]?.value || '';
        this.selectedEvent = eventCode.split('-')[0].trim().trim();

        if (selectedCode.length > 0) {
          const foundVal = this.eventTypeOptions.find(
            (val) => val.label.trim().substring(0, 2) === selectedCode,
          );
          this.addExceptionsForm.get('eventType')?.setValue(foundVal?.value);
        }
      }),
    );
  }

  private getReasons(eventCode = '', selectedCode = '') {
    if (eventCode !== '') {
      const code = eventCode?.split('-')[0]?.trim()?.trim();
      this.selectedEvent = code;
      return this.exceptionsService.getExceptionReasons(code || eventCode).pipe(
        map((getReasons) => {
          this.reasonOptions = [];
          const reasons = getReasons?.response?.reasons || [];
          this.reasonOptions = reasons.map((data) => {
            return {
              label: data.reason,
              value: data.reason,
            };
          });
          this.reasonOptions.sort((a, b) => a.label.localeCompare(b.label));

          if (selectedCode?.length > 0) {
            const foundVal = this.reasonOptions.find(
              (val) => val.label.trim().substring(0, 2) === selectedCode,
            );
            this.addExceptionsForm.get('reason')?.setValue(foundVal?.value);
          }
        }),
      );
    } else {
      return of(undefined);
    }
  }

  private getStatusResolution(
    reasonCode = '',
    selectedStatusCode = '',
    selectedResolutionCode = '',
  ) {
    if (reasonCode !== '') {
      const code = reasonCode?.split('-')[0]?.trim()?.trim();
      this.selectedReason = reasonCode?.split('-')[0]?.trim()?.trim();
      return forkJoin([
        this.exceptionsService.getExceptionStatuses(code || reasonCode),
        this.exceptionsService.getExceptionResolutions(code),
      ]).pipe(
        take(1),
        map((values: [GetExceptionStatuses, GetExceptionResolutions]) => {
          this.statusOptions = [];
          this.resolutionOptions = [];
          const statuses = values[0]?.response?.statuses || [];
          const resolutions = values[1]?.response?.resolutions || [];

          // Populate Status Codes
          this.statusOptions = statuses.map((data) => {
            return {
              label: data.status,
              value: data.status,
            };
          });
          this.statusOptions.sort((a, b) => a.label.localeCompare(b.label));

          // Populate Resolution Codes
          this.resolutionOptions = resolutions.map((data) => {
            return {
              label: data.resolution,
              value: data.resolution,
            };
          });
          this.resolutionOptions.sort((a, b) => a.label.localeCompare(b.label));

          // Pre-fill Status Codes
          if (selectedStatusCode.length > 0) {
            this.addExceptionsForm.get('type')?.setValue(RADIO_VALUES.STATUS);
            const foundVal = this.statusOptions.find(
              (val) => val.label.trim().substring(0, 2) === selectedStatusCode,
            );
            this.addExceptionsForm
              .get('select')
              ?.setValue(foundVal?.value ?? selectedStatusCode);
            this.showAdditionalInfo = true;
          }

          // Pre-fill Resolution Codes
          if (selectedResolutionCode.length > 0) {
            this.addExceptionsForm
              .get('type')
              ?.setValue(RADIO_VALUES.RESOLUTION);
            const foundVal = this.resolutionOptions.find(
              (val) =>
                val.label.trim().substring(0, 2) === selectedResolutionCode,
            );
            this.addExceptionsForm
              .get('select')
              ?.setValue(foundVal?.value ?? selectedResolutionCode);
            this.showAdditionalInfo = true;
          }
        }),
      );
    } else {
      return of(undefined);
    }
  }

  private disableDropdowns(body: AddToBatchResponseBody) {
    if (body.disableAddToBatch) {
      this.addExceptionsForm.get('trackingNumbers')?.disable();
    }

    if (body.showDisabledEventDropDown) {
      this.addExceptionsForm.get('eventType')?.disable();
    }

    if (body.showDisabledReasonDropDown) {
      this.addExceptionsForm.get('reason')?.disable();
    }

    if (
      body.showDisabledStatusDropDown ||
      body.showDisabledResolutionDropDown
    ) {
      this.addExceptionsForm.get('select')?.disable();
    }
  }

  private updateDropdownValues(body: AddToBatchResponseBody) {
    // Clear previously selected dropdown values if an intercept
    if (
      body?.reason?.length > 0 ||
      body?.eventType?.length > 0 ||
      body?.status?.length > 0 ||
      body?.resolution?.length > 0
    ) {
      this.clearAllDropdowns();
    }

    // Get new dropdown values and select them in the dropdown where applicable
    forkJoin([
      this.getEventTypes(body.eventType),
      this.getReasons(body.eventType, body.reason),
      this.getStatusResolution(body.reason, body.status, body.resolution),
    ])
      .pipe(
        take(1),
        switchMap(() => {
          // If filled resolution or status, get submit destination
          return this.getSubmitDestination().pipe(take(1));
        }),
        finalize(() => {
          this.commonUtils.lockUpdateLoadingModal(false);
          this.commonUtils.updateLoadingModal(false);
        }),
      )
      .subscribe();
  }

  private updateAdditionalInfo(body: AddToBatchResponseBody) {
    // FIX THIS IN THE DATE PICKER AT SOME POINT
    // Get timezone offset to add on to mat date picker to offset
    const val = Date.parse(body.selectedFutureDate);
    const offset = new Date(Date.now()).getTimezoneOffset() * 60 * 1000;

    // Update Future Day Delivery if applicable
    if (body.selectedFutureDate) {
      this.addExceptionsForm.addControl(
        'filledFutureDate',
        new FormControl(new Date(val + offset).toISOString()),
      );
    }

    // Fill in addresses fields if applicable otherwise disable the field
    if (body?.originalCustomer?.address) {
      this.updateAddress(body.originalCustomer, 'originalCustomer');
    } else {
      this.locationService
        .getCurrentLocation$()
        .pipe(take(1))
        .subscribe((val) => {
          // If no value then default the country value to current location's value
          this.addExceptionsForm
            .get('originalCustomer')
            ?.get('countryShortCode')
            ?.setValue(val.location?.address?.isoCode?.toUpperCase());
        });
    }

    if (body?.newCustomer?.address) {
      this.updateAddress(body.newCustomer, 'newCustomer');
      if (this.addExceptionsForm.get('newCustomer')?.value) {
        const emptyField = Object.entries(
          this.addExceptionsForm.get('newCustomer')?.value,
        ).some((val) => {
          if (val[0] === 'polDivThree') {
            return false;
          } else {
            return val[1] === undefined || val[1] === null;
          }
        });
        this.addExceptionsForm
          .get('newCustomer')
          ?.get('prefilled')
          ?.setValue(!emptyField);
      }
    } else {
      this.locationService
        .getCurrentLocation$()
        .pipe(take(1))
        .subscribe((val) => {
          // If no value then default the country value to current location's value
          this.addExceptionsForm
            .get('newCustomer')
            ?.get('countryShortCode')
            ?.setValue(val.location?.address?.isoCode?.toUpperCase());
        });
    }

    // Update tracking no selectedServiceLevel if applicable
    if (body.selectedServiceLevel) {
      this.addExceptionsForm
        .get('origServiceLevel')
        ?.setValue(body.selectedServiceLevel);
    }
  }

  private updateAddress(value: Address, formValue: string) {
    const val = this.addExceptionsForm.get(formValue);

    val?.get('customerName')?.setValue(value.address.customerName);
    val?.get('streetName')?.setValue(value.address.streetName);
    val?.get('polDivOne')?.setValue(value.address.polDivOne);
    val?.get('polDivTwo')?.setValue(value.address.polDivTwo);
    val?.get('polDivThree')?.setValue(value.address.polDivThree);
    val?.get('postalCode')?.setValue(value.address.postalCode);
    val
      ?.get('countryShortCode')
      ?.setValue(value.address.country.isoCode.toUpperCase());
  }

  private resetField(controlName: string, enable = true) {
    if (this.addExceptionsForm.get(controlName)?.value?.length > 0) {
      this.addExceptionsForm.get(controlName)?.reset();
      this.addExceptionsForm.get(controlName)?.markAsPristine();
      this.addExceptionsForm.get(controlName)?.markAsUntouched();
    }

    if (controlName === 'type') {
      this.addExceptionsForm.get('type')?.setValue(undefined);
      this.addExceptionsForm.get(controlName)?.markAsPristine();
      this.addExceptionsForm.get(controlName)?.markAsUntouched();
    }

    if (enable) {
      // If field is disabled because it is part of intercept exception, re-enable the field
      this.addExceptionsForm.get(controlName)?.enable();
    }
  }

  private markFormPristineIfEmpty(): void {
    const tnArray = (this.addExceptionsForm.get('trackingNumbers')?.value ??
      []) as FormTrackingNumber[];
    const current = (this.addExceptionsForm.get('currentTrackingNumber')
      ?.value ?? '') as string;
    const nothingToClear =
      (!tnArray || tnArray.length === 0) &&
      (!current || current.trim().length === 0);

    if (nothingToClear) {
      this.addExceptionsForm.markAsPristine();
      this.addExceptionsForm.markAsUntouched();
      this.addExceptionsForm.updateValueAndValidity();
    }
  }

  private getAllTrackingErrors(): string[] {
    const errors: string[] = [];

    this.trackingNumberList?.forEach((tn) => {
      if (!tn?.errors) return;

      if (tn.errors.invalidError) {
        errors.push('INVALID_TRACKING_NUMBER');
      }
      if (tn.errors.existsError) {
        errors.push('TRACKING_EXISTS');
      }
      if (tn.errors.fullBatch) {
        errors.push('FULL_BATCH');
      }
      if (tn.errors.intercept) {
        errors.push('INTERCEPT_ERROR');
      }
      if (tn.errors.invalidShipperNumber) {
        errors.push('INVALID_RTS_SHIPPER_NO');
      }
      if (tn.errors.missingShipperId) {
        errors.push('MISSING_SHIPPER_ID');
      }
    });

    return errors;
  }

  private updateTrackingNumberBannerError(): void {
    const ctrl = this.addExceptionsForm.get('trackingNumbers');
    if (!ctrl) return;

    const allErrors = this.getAllTrackingErrors();

    // No errors → clear and exit
    if (allErrors.length === 0) {
      ctrl.setErrors(null);
      return;
    }

    // Pick the last/highest-priority error
    const latestError = allErrors[allErrors.length - 1];

    // Map backend error codes to Angular FormControl error keys
    const errorMap: Record<string, string> = {
      INVALID_ACCOUNT: 'invalidAccount',
      TRACKING_EXISTS: 'trackingExists',
      FULL_BATCH: 'fullBatch',
      INTERCEPT_ERROR: 'interceptError',
      INVALID_TRACKING_NUMBER: 'invalidTrackingNumber',
      INVALID_RTS_SHIPPER_NO: 'invalidShipperNumber',
      MISSING_SHIPPER_ID: 'null',
    };

    const angularErrorKey = errorMap[latestError];

    // Merge new error with existing ones to avoid overwriting
    const existing = ctrl.errors || {};
    ctrl.setErrors({
      ...existing,
      [angularErrorKey]: true,
    });
  }
}
