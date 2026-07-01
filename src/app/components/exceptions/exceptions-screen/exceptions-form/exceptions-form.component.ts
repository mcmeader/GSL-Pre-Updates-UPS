import { DatePipe } from '@angular/common';
import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  OnInit,
  Output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { filter, map, take, tap } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { CurrentLocation, UserAdmin } from 'src/app/core/models/admin';
import {
  FormTrackingNumber,
  TrackingNumber,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import {
  ExceptionSubmitRequest,
  PrintLabel,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { COMMON_CONSTS, FormStep } from '../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION, CONSTS } from './exceptions-form.constants';
import { FormMode } from './sub-screens/additional-info-form/additional-info-form.constants';
import { RADIO_VALUES } from './sub-screens/exception-entry/exception-entry.constants';
import { DisplayData } from './sub-screens/exception-summary/exception-summary.constants';

@Component({
  selector: 'app-exceptions-form',
  templateUrl: './exceptions-form.component.html',
  standalone: false,
})
export class ExceptionsFormComponent implements OnInit {
  @Output() updateTitle = new EventEmitter();
  @Output() updateFormSteps = new EventEmitter<FormStep>();
  @Output() submitData = new EventEmitter();

  readonly destroy = inject(DestroyRef);
  private userService = inject(UserService);
  private locationService = inject(LocationService);

  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS };
  readonly formStepEnum = FormStep;
  readonly FormMode = FormMode;

  isRTSForm = false;
  isAddressCorrection = false;
  showAdditionalEntryInfo = false;
  trackingNumbers: TrackingNumber[] = [];
  currentUser!: UserAdmin;
  addExceptionsForm!: FormGroup;
  additionalInfoForm!: FormGroup | null;
  summaryDisplayData!: DisplayData;
  labels!: PrintLabel[];
  currentFormStep: FormStep = FormStep.EXCEPTION;
  currentLocation!: CurrentLocation;

  constructor(
    public readonly commonUtils: CommonUtils,
    private fb: FormBuilder,
    private exceptionsService: ExceptionsScreenService,
    private dateFormatter: DatePipe,
    private commonExceptions: CommonExceptionsUtils,
  ) {}

  /**
   * Angular lifecycle hook: Initializes the component.
   * - Fetches current user via RuntimeServiceProvider.
   * - Resets form values to default after user is loaded.
   * - Initializes exception entry forms.
   */
  ngOnInit() {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user): user is UserAdmin => !!user),
        tap((value) => {
          this.currentUser = value;
          this.resetAllValuesToDefault();
        }),
      )
      .subscribe();

    this.initForms();
  }

  /**
   * Handles button click actions (Back or Next).
   * - BACK: Navigates to previous step.
   * - NEXT: Validates enterprise denied values, clears unnecessary fields, and moves to next step.
   * @param $event - Action type from BUTTON_ACTION enum.
   */
  buttonClick($event: BUTTON_ACTION) {
    switch ($event) {
      case BUTTON_ACTION.BACK:
        this.onBack();
        break;
      case BUTTON_ACTION.NEXT:
        if (
          this.addExceptionsForm.get('enterpriseDeniedValues')?.value?.length >
          0
        ) {
          this.commonUtils.openDoNotProcessModal(
            this.addExceptionsForm.get('enterpriseDeniedValues')?.value,
          );
        } else {
          //Check if any filled form fields shouldn't be there anymore
          this.checkClearFields();
          this.onNext();
        }
        break;
    }
  }

  /**
   * Updates flags for next step based on form values.
   * - Sets `isAddressCorrection` and `isRTSForm` from respective form controls.
   */
  updateNextStep() {
    this.isAddressCorrection = this.addExceptionsForm.get(
      'showAddressCorrScreen',
    )?.value;
    this.isRTSForm = this.addExceptionsForm.get('showRTSAddInfoScreen')?.value;
  }

  /**
   * Resets all form values and state to defaults.
   * - Reinitializes forms.
   * - Clears additional info form.
   * - Resets flags and current step.
   * - Emits title update event.
   */
  resetAllValuesToDefault() {
    this.initForms();
    this.additionalInfoForm = null;
    this.isRTSForm = false;
    this.isAddressCorrection = false;
    this.showAdditionalEntryInfo = false;
    this.currentFormStep = this.formStepEnum.EXCEPTION;
    this.updateTitle.emit(this.CONSTANTS.CARD_TITLE);
  }

  /**
   * Handles navigation to next step based on current form step.
   * - EXCEPTION: Validates and moves to next exception entry.
   * - ADDRESS_CORR: Validates and moves to next address correction step.
   * - RTS: Creates additional info form and moves to ADDITIONAL_INFO step.
   * - Default: Submits form and navigates to summary.
   */
  onNext() {
    switch (this.currentFormStep) {
      //Exception Screen has a lot of different paths, so split into its own function
      case this.formStepEnum.EXCEPTION:
        this.checkNextExceptionsEntry();
        break;
      //Address Correct has a few different paths, so split into its own function
      case this.formStepEnum.ADDRESS_CORR:
        this.checkNextAddressCorrection();
        break;
      //If on RTS screen, go to additional info screen
      case this.formStepEnum.RTS:
        if (!this.additionalInfoForm) {
          this.additionalInfoForm = this.fb.group({});
          this.createAdditionalInfoForm();
        }
        this.updateCurrentFormStep(this.formStepEnum.ADDITIONAL_INFO);
        break;
      //All other cases will submit and go to the summary screen
      //If not requiring an address correction and address info exists already, remove it
      default:
        this.onSubmit();
        break;
      /////////////////////////////////////////////
    }
  }

  /**
   * Handles navigation back to previous step based on current form step.
   * - ADDITIONAL_INFO: Moves back to previous additional info step.
   * - ADDRESS_CORR / RTS: Disables address fields and moves to EXCEPTION step.
   * - SUMMARY: Resets all values to defaults.
   * - Default: Moves to EXCEPTION step.
   */
  navigateBack() {
    switch (this.currentFormStep) {
      //If for some reason this comes up, stay on same screen
      case this.formStepEnum.EXCEPTION:
        this.updateCurrentFormStep(this.formStepEnum.EXCEPTION);
        break;
      /////////////////////////////////////////////
      //Additional Info Screen has a lot of different paths, so split into its own function
      case this.formStepEnum.ADDITIONAL_INFO:
        this.checkBackAdditionalInfo();
        break;
      /////////////////////////////////////////////
      //If Address Corr or RTS Additional Info disable the address in form requirements
      //and go to exceptions screen
      case this.formStepEnum.ADDRESS_CORR:
      case this.formStepEnum.RTS:
        this.addExceptionsForm.get('originalCustomer')?.disable();
        this.addExceptionsForm.get('newCustomer')?.disable();
        this.updateCurrentFormStep(this.formStepEnum.EXCEPTION);
        break;
      /////////////////////////////////////////////
      //If Summary Page then reset whole form and associated values to defaults
      case this.formStepEnum.SUMMARY:
        this.resetAllValuesToDefault();
        break;
      /////////////////////////////////////////////
      //All other cases default to Exception Entry Screen
      default:
        this.updateCurrentFormStep(this.formStepEnum.EXCEPTION);
        break;
      /////////////////////////////////////////////
    }
  }

  /**
   * Submits exception data to backend.
   * - Collects form values.
   * - Calls ExceptionsScreenService.submitException().
   * - Handles errors by opening Do Not Process modal.
   * - On success: Updates step to SUMMARY, emits events, updates banner, and stores labels.
   */
  onSubmit() {
    const batch = this.getFormValues();

    if (this.currentUser?.location) {
      this.exceptionsService
        .submitException(this.currentUser.location, batch)
        .pipe(
          take(1),
          map((returnVal) => {
            if (returnVal.errors) {
              this.commonUtils.openDoNotProcessModal(returnVal.errors);
              return null;
            }
            return returnVal;
          }),
          filter((val) => !!val),
        )
        .subscribe((returnVal) => {
          this.updateCurrentFormStep(this.formStepEnum.SUMMARY);
          this.updateTitle.emit(this.CONSTANTS.PROCESSED);
          this.submitData.emit();
          this.labels = returnVal.response.labels;
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        });
    }
  }

  /**
   * Updates the current form step and emits related events.
   * - * - Updates `currentFormStep`.
   * - Emits `updateFormSteps` and updates title.
   * @param value - New form step from FormStep enum.
   */
  updateCurrentFormStep(value: FormStep) {
    this.currentFormStep = value;
    this.updateFormSteps.emit(value);
    this.updateFormTitle(value);
  }

  createAdditionalInfoForm() {
    const formArray = this.addExceptionsForm
      .get('trackingNumbersSummary')
      ?.value?.map((value: TrackingNumber) => {
        const isPtnNumber = value.originalTrackno.substring(0, 2) !== '1Z';
        const group = this.fb.group({
          trackingNo: [value.originalTrackno || ''],
          shipperId: [value.originalShipper || ''],
          rtsTrackingNumber: [
            value.rtsTrackno || '',
            Validators.compose([Validators.required]),
          ],
          rtsShipperId: [
            value.rtsTracknoShipper || '',
            Validators.compose([Validators.required]),
          ],
          selectedOriginalServiceLevel: [
            value.selectedOriginalServiceLevel || '',
            Validators.compose([Validators.required]),
          ],
          selectedRTSServiceLevel: [value.selectedRTSServiceLevel || ''],
          isRtsNumber: [this.isRTSForm],
          isPtnNumber: [isPtnNumber],
          isNewPtnNumber: [false],
          unknownShipperNumber: [false],
        });
        if (isPtnNumber && !this.isRTSForm) {
          group.get('rtsTrackingNumber')?.clearValidators();
          group.get('rtsShipperId')?.clearValidators();
        }
        if (!isPtnNumber && this.isRTSForm) {
          group.get('selectedOriginalServiceLevel')?.clearValidators();
        }
        if (!isPtnNumber && !this.isRTSForm) {
          group.get('selectedServiceLevel')?.clearValidators();
          group.get('rtsTrackingNumber')?.clearValidators();
          group.get('rtsShipperId')?.clearValidators();
        }
        return group;
      });
    this.additionalInfoForm = this.fb.group({
      value: this.fb.array(formArray),
    });
  }

  /**
   * Builds the payload for Exception submission from the current form state.
   * - Extracts core fields (`eventType`, `reason`, `remarks`, flags, and recent tracking numbers).
   * - Normalizes radio selection (`status` or `resolution`) by splitting "CODE - Description".
   * - Formats `selectedFutureDate` using `DatePipe` if provided.
   * - Conditionally attaches `originalCustomer`/`newCustomer` address blocks when flags and values warrant it.
   * - When `additionalInfoForm` is dirty & valid, merges RTS-specific values (tracking number, shipper, service levels)
   *   into `recentTracknos`.
   * - Also constructs `summaryDisplayData` for the Summary screen UI.
   *
   * @returns {ExceptionSubmitRequest} Fully formed request body for submit API.
   */
  getFormValues(): ExceptionSubmitRequest {
    const etype = this.addExceptionsForm.get('eventType')?.value;
    const reason = this.addExceptionsForm.get('reason')?.value;
    const type = this.addExceptionsForm.get('type')?.value;
    const select = this.addExceptionsForm.get('select')?.value;
    const remarks = this.addExceptionsForm.get('remarks')?.value;
    const selectedDate = this.addExceptionsForm.get('selectedFutureDate')
      ?.value as Date;
    const recentTracknos = this.addExceptionsForm.get(
      'trackingNumbersSummary',
    )?.value;
    const originalCustomer = this.addExceptionsForm.get('originalCustomer');
    const newCustomer = this.addExceptionsForm.get('newCustomer');

    const formValues = {
      eventType: etype?.split('-')[0].trim(),
      reason: reason?.split('-')[0].trim(),
      remarks: remarks || '',
      recentTracknos: recentTracknos,
      showAddressCorrScreen: this.addExceptionsForm.get('showAddressCorrScreen')
        ?.value,
      showFutureDate: this.addExceptionsForm.get('showFutureDate')?.value,
      showRTSAddInfoScreen: this.addExceptionsForm.get('showRTSAddInfoScreen')
        ?.value,
    } as ExceptionSubmitRequest;

    //Put either status or resolution in the request and split out description if it exists
    if (type === RADIO_VALUES.STATUS) {
      formValues.status = select?.split('-')[0].trim() ?? select;
    } else if (type === RADIO_VALUES.RESOLUTION) {
      formValues.resolution = select?.split('-')[0].trim() ?? select;
    }

    //If selected future date was required include in request
    if (selectedDate) {
      formValues.selectedFutureDate = this.dateFormatter.transform(
        selectedDate,
        'yyyy-MM-dd',
      ) as string;
    }

    //Add on address forms if the data exists and should be submitted
    if (
      (formValues.showAddressCorrScreen || formValues.showRTSAddInfoScreen) &&
      !!originalCustomer?.value?.country &&
      !!newCustomer?.value?.country
    ) {
      formValues.newCustomer = { address: newCustomer?.value };
      formValues.originalCustomer = { address: originalCustomer?.value };
    }

    //Add on additional values if present for rtsTrackingNos
    if (this.additionalInfoForm?.dirty && this.additionalInfoForm?.valid) {
      const newValues: TrackingNumber[] = [];
      this.additionalInfoForm
        .get('value')
        ?.value.forEach((value: TrackingNumber) => {
          const foundValue = recentTracknos.find(
            (recentNos: TrackingNumber) =>
              value.trackingNo === recentNos.originalTrackno,
          );

          newValues.push({
            ...foundValue,
            rtsTrackno: value.rtsTrackingNumber,
            rtsTracknoShipper: value.rtsShipperId,
            selectedOriginalServiceLevel:
              value.selectedOriginalServiceLevel?.value || '',
            selectedRTSServiceLevel: value.selectedRTSServiceLevel?.value || '',
          });
        });
      formValues.recentTracknos = newValues;
    }

    //Craft displayed data on Summary Screen
    this.summaryDisplayData = {
      eventType: etype || '',
      reason: reason || '',
      status: type === RADIO_VALUES.STATUS ? select : '',
      resolution: type === RADIO_VALUES.RESOLUTION ? select : '',
      originalAddress: formValues.originalCustomer,
      shipperAddress: formValues.newCustomer,
      selectedFutureDate: formValues.selectedFutureDate,
      tableData: formValues.recentTracknos,
    };

    return formValues;
  }

  /**
   * Indicates whether the current tracking numbers collection contains at least one PTN number.
   * - Checks `addExceptionsForm.trackingNumbers` control and inspects `additionalInfo.isPtnNumber`.
   *
   * @returns {boolean} True if any entry is PTN; otherwise false.
   */
  get hasPtnNumber() {
    return (
      this.addExceptionsForm
        .get('trackingNumbers')
        ?.value.filter((trackingNum: FormTrackingNumber) => {
          return trackingNum?.additionalInfo?.isPtnNumber;
        }).length > 0
    );
  }

  /**
   * Decides the "Next" navigation path from the Exception Entry screen.
   * Flow:
   * - If DDO condition is present and Address Correction is required, show banner and halt.
   * - If "newCustomer" is not prefilled, enable it for editing.
   * - If RTS path is selected: enable address groups and go to RTS step.
   * - If Address Correction path is selected: enable original address and go to Address Correction step.
   * - If contains PTN and neither RTS nor Address Correction: open Additional Info screen and build its form.
   * - Otherwise: submit the form and navigate to Summary.
   *
   * Side-effects: Enables/disables address groups, may create additional info form, updates current step, or triggers submit.
   */
  private checkNextExceptionsEntry() {
    //In rare case where list contains a DDO number and resolution causes Address Correction Navigation
    if (!this.checkDDO()) {
      //If Intercept that has filled in address values for new customer and needs to be edited enable
      if (
        this.addExceptionsForm.get('newCustomer')?.get('prefilled')?.value ===
        false
      ) {
        this.addExceptionsForm.get('newCustomer')?.enable();
      }
      switch (true) {
        //If RTS go to RTS Additional Info Screen
        case this.isRTSForm:
          this.addExceptionsForm.get('originalCustomer')?.enable();
          this.addExceptionsForm.get('newCustomer')?.enable();
          this.updateCurrentFormStep(this.formStepEnum.RTS);
          break;
        /////////////////////////////////////////////
        //If Address Correction go to Address Correction Screen
        case this.isAddressCorrection:
          this.addExceptionsForm.get('originalCustomer')?.enable();
          //If value is an intercept exception, DON'T allow editing
          this.updateCurrentFormStep(this.formStepEnum.ADDRESS_CORR);
          break;
        /////////////////////////////////////////////
        //If Not RTS or Address Correction and contains a PTN and go to additional info screen
        case this.hasPtnNumber && !this.isRTSForm && !this.isAddressCorrection:
          this.additionalInfoForm = this.fb.group({});
          this.createAdditionalInfoForm();
          this.updateCurrentFormStep(this.formStepEnum.ADDITIONAL_INFO);
          break;
        /////////////////////////////////////////////
        /////////////////////////////////////////////
        //All other cases submit and go to summary screen
        default:
          this.onSubmit();
          break;
        /////////////////////////////////////////////
      }
    }
  }

  /**
   * Checks for DDO constraints that prevent proceeding to Address Correction.
   * - Looks for any tracking number with `additionalInfo.ddo === true`.
   * - If Address Correction flag is also set, shows a DDO error banner and blocks navigation.
   *
   * @returns {boolean} True when DDO condition requires halting; otherwise false.
   */
  private checkDDO() {
    if (
      (
        this.addExceptionsForm.get('trackingNumbers')
          ?.value as FormTrackingNumber[]
      )
        ?.map((val) => val.additionalInfo.ddo)
        .includes(true) &&
      !!this.addExceptionsForm.get('showAddressCorrScreen')?.value
    ) {
      this.commonUtils.updateBannerType(BANNER_TYPE.DDO_ERROR);
      return true;
    } else {
      return false;
    }
  }

  /**
   * Decides the "Next" navigation path from the Address Correction screen.
   * - If PTN is present: go to Additional Info screen (create the form on the fly).
   * - Otherwise: submit and navigate to Summary.
   *
   * Side-effects: May create additional info form and update the current step; or trigger submit.
   */
  private checkNextAddressCorrection() {
    //If on Address Correction Screen with PTNs go to additional info screen
    if (this.hasPtnNumber) {
      this.additionalInfoForm = this.fb.group({});
      this.createAdditionalInfoForm();
      this.updateCurrentFormStep(this.formStepEnum.ADDITIONAL_INFO);
    } else {
      //Otherwise submit and go to summary screen
      this.onSubmit();
    }
  }

  /**
   * Handles Back navigation behavior.
   * - If already on Summary: navigates back immediately.
   * - Otherwise: prompts a warning modal; on ACCEPT, navigates back based on current step.
   *
   * Side-effects: Opens modal; may call `navigateBack()` on user confirmation.
   */
  private onBack() {
    if (this.currentFormStep === this.formStepEnum.SUMMARY) {
      this.navigateBack();
    } else {
      this.commonUtils
        .openWarningModal({
          header: this.CONSTANTS.ALERT,
          body: this.CONSTANTS.ALERT_MESSAGE,
        })
        .afterClosed()
        .subscribe((resp) => {
          if (resp.button === BUTTON_CLICK.ACCEPT) {
            this.navigateBack();
          }
        });
    }
  }

  /**
   * Decides the "Back" navigation target when currently on Additional Info.
   * - If RTS path was active: return to RTS step.
   * - If Address Correction was active: return to Address Correction step.
   * - Otherwise: return to Exception Entry step.
   *
   * * Side-effects: Updates current form step accordingly via `updateCurrentFormStep(...)`.
   */
  private checkBackAdditionalInfo() {
    switch (true) {
      //If Additional Info Screen and has RTS, then go back to RTS Address Screen
      case this.isRTSForm:
        this.updateCurrentFormStep(this.formStepEnum.RTS);
        break;
      /////////////////////////////////////////////
      //If Additional Info Screen and has Address Corr, then go to Address Correction Screen
      case this.isAddressCorrection:
        this.updateCurrentFormStep(this.formStepEnum.ADDRESS_CORR);
        break;
      /////////////////////////////////////////////
      //All other cases default to Exception Entry Screen
      default:
        this.updateCurrentFormStep(this.formStepEnum.EXCEPTION);
        break;
      /////////////////////////////////////////////
    }
  }

  /**
   * Initializes the exception entry forms using the current location.
   * Flow:
   * - Resolves `LocationService` via `serviceProvider`.
   * - Subscribes to `getCurrentLocation$()` and stores `currentLocation`.
   * - Builds `addExceptionsForm` via `commonExceptions.initializeForm(val)`.
   *
   * Unsubscription:
   * - All streams are bound to `destroy$` to auto-unsubscribe on `ngOnDestroy`.
   *
   * Side-effects:
   * - Mutates `currentLocation` and `addExceptionsForm`.
   */
  private initForms() {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currentLocation = val;
        this.addExceptionsForm = this.commonExceptions.initializeForm(val);
      });
  }

  /**
   * Updates the card title and form state flags based on the current form step.
   * Behavior:
   * - RTS: sets `isRTSForm=true`, `isAddressCorrection=false`, emits RTS title.
   * - ADDRESS_CORR: sets `isAddressCorrection=true`, `isRTSForm=false`, emits Address Correction title.
   * - ADDITIONAL_INFO: emits Additional Info Needed title.
   * - EXCEPTION: emits the base card title.
   * - SUMMARY: emits Processed title.
   *
   * @param value - The target step to reflect in title/flags (FormStep enum).
   * Side-effects:
   * - Emits `updateTitle` event.
   * - Mutates `isRTSForm` / `isAddressCorrection`.
   */
  private updateFormTitle(value: FormStep) {
    //Update Card Title
    switch (value) {
      case this.formStepEnum.RTS:
        this.isAddressCorrection = false;
        this.isRTSForm = true;
        this.updateTitle.emit(this.CONSTANTS.RTS_INFO);
        break;
      case this.formStepEnum.ADDRESS_CORR:
        this.isAddressCorrection = true;
        this.isRTSForm = false;
        this.updateTitle.emit(this.CONSTANTS.ADDRESS_CORR);
        break;
      case this.formStepEnum.ADDITIONAL_INFO:
        this.updateTitle.emit(this.CONSTANTS.ADDITIONAL_INFO_NEEDED);
        break;
      case this.formStepEnum.EXCEPTION:
        this.updateTitle.emit(this.CONSTANTS.CARD_TITLE);
        break;
      case this.formStepEnum.SUMMARY:
        this.updateTitle.emit(this.CONSTANTS.PROCESSED);
        break;
    }
  }

  /**
   * Clears or removes fields that should not be present for the current path,
   * ensuring the submit payload is consistent with selected flags.
   *
   * Behavior:
   * - If neither Address Correction nor RTS Additional Info should be shown AND
   *   both customer forms exist, remove `newCustomer` and `originalCustomer` controls.
   * - If Future Date is not required and a selected date exists, remove `selectedFutureDate` control.
   * - If RTS Additional Info should not be shown AND there are no PTN/RTS numbers in `trackingNumbers`,
   *   reset `additionalInfoForm`.
   *
   * Side-effects:
   * - Removes controls from `addExceptionsForm`.
   * - Resets `additionalInfoForm` when irrelevant.
   */
  private checkClearFields() {
    //If shouldn't show address correction screen and still have values for customers, clear them
    if (
      this.addExceptionsForm.get('showAddressCorrScreen')?.value !== true &&
      this.addExceptionsForm.get('showRTSAddInfoScreen')?.value !== true &&
      !!this.addExceptionsForm.get('newCustomer')?.value &&
      !!this.addExceptionsForm.get('originalCustomer')?.value
    ) {
      this.addExceptionsForm.removeControl('newCustomer');
      this.addExceptionsForm.removeControl('originalCustomer');
    }

    //If shouldn't need future date and still have values for future date, clear them
    if (
      this.addExceptionsForm.get('showFutureDate')?.value !== true &&
      !!this.addExceptionsForm.get('selectedFutureDate')?.value
    ) {
      this.addExceptionsForm.removeControl('selectedFutureDate');
    }

    //If shouldn't show rts additional info, clear all previously filled in fields
    if (
      this.addExceptionsForm.get('showRTSAddInfoScreen')?.value !== true &&
      !this.addExceptionsForm
        .get('trackingNumbers')
        ?.value.some(
          (val: { additionalInfo: { isPtnNumber: any; isRTSNumber: any } }) =>
            val.additionalInfo.isPtnNumber || val.additionalInfo.isRTSNumber,
        )
    ) {
      this.additionalInfoForm?.reset();
    }
  }
}
