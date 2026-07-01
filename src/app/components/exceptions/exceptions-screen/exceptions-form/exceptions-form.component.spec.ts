import { DatePipe } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed, fakeAsync } from '@angular/core/testing';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';

import { UserAdmin } from 'src/app/core/models/admin';
import { TrackingNumber } from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { ExceptionSubmitRequest } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { COMMON_CONSTS, FormStep } from '../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../shared/common-utils/common-exceptions.utils';
import { ExceptionsFormComponent } from './exceptions-form.component';
import { BUTTON_ACTION, CONSTS } from './exceptions-form.constants';

describe('ExceptionsFormComponent', () => {
  let component: ExceptionsFormComponent;
  let fixture: ComponentFixture<ExceptionsFormComponent>;
  let exceptionsServiceSpy: jasmine.SpyObj<ExceptionsScreenService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let commonExceptionsSpy: jasmine.SpyObj<CommonExceptionsUtils>;
  let mockUserSpy: jasmine.SpyObj<UserService>;
  let mockLocSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExceptionsFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        DatePipe,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'openWarningModal',
          ]),
        },
        {
          provide: ExceptionsScreenService,
          useValue: jasmine.createSpyObj(ExceptionsScreenService, [
            'submitException',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentLocation$']),
        },
        {
          provide: CommonExceptionsUtils,
          useValue: jasmine.createSpyObj<CommonExceptionsUtils>(
            'CommonExceptionsUtils',
            ['initializeForm'],
          ),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExceptionsFormComponent);
    component = fixture.componentInstance;
    exceptionsServiceSpy = TestBed.inject(
      ExceptionsScreenService,
    ) as jasmine.SpyObj<ExceptionsScreenService>;
    exceptionsServiceSpy.submitException.and.returnValue(of());
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => {
        return of({ button: BUTTON_CLICK.ACCEPT });
      },
    } as MatDialogRef<WarningModalComponent, unknown>);
    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    mockLocSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );
    commonExceptionsSpy = TestBed.inject(
      CommonExceptionsUtils,
    ) as jasmine.SpyObj<CommonExceptionsUtils>;

    const mockForm = new FormGroup({
      eventType: new FormControl(null, Validators.required),
      reason: new FormControl(null, Validators.required),
      type: new FormControl(null, Validators.required),
      select: new FormControl(null, Validators.required),
      remarks: new FormControl(),
      currentTrackingNumber: new FormControl(null, Validators.maxLength(18)),
      trackingNumbers: new FormControl([], Validators.required),
      trackingNumbersSummary: new FormControl(),
      originalCustomer: new FormGroup({
        customerName: new FormControl(null, Validators.required),
        streetName: new FormControl(null, Validators.required),
        polDivTwo: new FormControl(null, Validators.required),
        polDivOne: new FormControl(null, Validators.required),
        polDivThree: new FormControl(null),
        postalCode: new FormControl(null, Validators.required),
        country: new FormControl(null, Validators.required),
      }),
      newCustomer: new FormGroup({
        customerName: new FormControl(null, Validators.required),
        streetName: new FormControl(null, Validators.required),
        polDivTwo: new FormControl(null, Validators.required),
        polDivOne: new FormControl(null, Validators.required),
        polDivThree: new FormControl(null),
        postalCode: new FormControl(null, Validators.required),
        country: new FormControl(null, Validators.required),
      }),
      showFutureDate: new FormControl(),
      showAddressCorrScreen: new FormControl(),
      showRTSAddInfoScreen: new FormControl(),
    });
    commonExceptionsSpy.initializeForm.and.returnValue(
      mockForm as FormGroup<any>,
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should get Current User and initialize forms', () => {
      const fb = TestBed.inject(FormBuilder);
      const expectedForm = fb.group({
        eventType: [null, [Validators.required]],
        reason: [null, [Validators.required]],
        type: [null, [Validators.required]],
        select: [null, [Validators.required]],
        remarks: [],

        currentTrackingNumber: [null, [Validators.maxLength(18)]],

        trackingNumbers: [[], [Validators.required]],
        trackingNumbersSummary: [],

        originalCustomer: fb.group({
          customerName: [null, [Validators.required, Validators.maxLength(25)]],
          streetName: [null, [Validators.required, Validators.maxLength(30)]],
          polDivOne: [null, [Validators.required, Validators.maxLength(2)]],
          polDivTwo: [null, [Validators.required, Validators.maxLength(30)]],
          polDivThree: [null, [Validators.maxLength(30)]],
          postalCode: [null, [Validators.required, Validators.maxLength(8)]],
          country: [null],
          countryShortCode: [null, [Validators.required]],
          prefilled: [false],
        }),

        newCustomer: fb.group({
          customerName: [null, [Validators.required, Validators.maxLength(25)]],
          streetName: [null, [Validators.required, Validators.maxLength(30)]],
          polDivOne: [null, [Validators.required, Validators.maxLength(2)]],
          polDivTwo: [null, [Validators.required, Validators.maxLength(30)]],
          polDivThree: [null, [Validators.maxLength(30)]],
          postalCode: [null, [Validators.required, Validators.maxLength(8)]],
          country: [null],
          countryShortCode: [null, [Validators.required]],
          prefilled: [false],
        }),

        showFutureDate: [],
        showAddressCorrScreen: [],
        showRTSAddInfoScreen: [],

        enterpriseDeniedValues: [[]],
        ddo: false,
      });

      expectedForm.get('originalCustomer')?.disable();
      expectedForm.get('newCustomer')?.disable();

      const commonExceptions = TestBed.inject(
        CommonExceptionsUtils,
      ) as jasmine.SpyObj<CommonExceptionsUtils>;
      commonExceptions.initializeForm.and.returnValue(expectedForm);

      component.addExceptionsForm = fb.group({
        trackingNumbersSummary: [],
        trackingNumbers: [[], [Validators.required]],
        originalCustomer: fb.group({}),
        newCustomer: fb.group({}),
      });

      component.currentUser = MOCK_USER;
      component.ngOnInit();
      expect(component.currentUser).toBe(MOCK_USER);
      expect(component.addExceptionsForm instanceof FormGroup).toBeTrue();
    });
  });

  describe('clickButton', () => {
    it('should open warning modal on clicking back and call navigate back if not on summary page', () => {
      const navigateBackSpy = spyOn(component, 'navigateBack');
      component.currentFormStep = FormStep.ADDRESS_CORR;
      component.buttonClick(BUTTON_ACTION.BACK);
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: CONSTS.ALERT,
        body: CONSTS.ALERT_MESSAGE,
      });
      expect(navigateBackSpy).toHaveBeenCalled();
    });

    it('should call onNext function on clicking next', () => {
      const onNextSpy = spyOn(component, 'onNext');
      component.buttonClick(BUTTON_ACTION.NEXT);
      expect(onNextSpy).toHaveBeenCalled();
    });
  });

  describe('updateNextStep', () => {
    it('on step update address correction and rts form flags should update', () => {
      component.isAddressCorrection = false;
      component.isRTSForm = false;
      component.addExceptionsForm.get('showAddressCorrScreen')?.setValue(true);
      component.addExceptionsForm.get('showRTSAddInfoScreen')?.setValue(true);
      component.updateNextStep();
      expect(component.isAddressCorrection).toBeTrue();
      expect(component.isRTSForm).toBeTrue();
    });
  });

  describe('resetAllValuesToDefault', () => {
    it('should reinitialize form, emit default card title, and reset all flags', () => {
      const updateTitleSpy = spyOn(component.updateTitle, 'emit');
      const fb = TestBed.inject(FormBuilder);
      const expectedForm = fb.group({
        eventType: [null, [Validators.required]],
        reason: [null, [Validators.required]],
        type: [null, [Validators.required]],
        select: [null, [Validators.required]],
        remarks: [],

        currentTrackingNumber: [null, [Validators.maxLength(18)]],

        trackingNumbers: [[], [Validators.required]],
        trackingNumbersSummary: [],

        originalCustomer: fb.group({
          customerName: [null, [Validators.required, Validators.maxLength(25)]],
          streetName: [null, [Validators.required, Validators.maxLength(30)]],
          polDivOne: [null, [Validators.required, Validators.maxLength(2)]],
          polDivTwo: [null, [Validators.required, Validators.maxLength(30)]],
          polDivThree: [null, [Validators.maxLength(30)]],
          postalCode: [null, [Validators.required, Validators.maxLength(8)]],
          country: [null],
          countryShortCode: [null, [Validators.required]],
          prefilled: [false],
        }),

        newCustomer: fb.group({
          customerName: [null, [Validators.required, Validators.maxLength(25)]],
          streetName: [null, [Validators.required, Validators.maxLength(30)]],
          polDivOne: [null, [Validators.required, Validators.maxLength(2)]],
          polDivTwo: [null, [Validators.required, Validators.maxLength(30)]],
          polDivThree: [null, [Validators.maxLength(30)]],
          postalCode: [null, [Validators.required, Validators.maxLength(8)]],
          country: [null],
          countryShortCode: [null, [Validators.required]],
          prefilled: [false],
        }),

        showFutureDate: [],
        showAddressCorrScreen: [],
        showRTSAddInfoScreen: [],

        enterpriseDeniedValues: [[]],
        ddo: false,
      });
      expectedForm.get('originalCustomer')?.disable();
      expectedForm.get('newCustomer')?.disable();
      component.addExceptionsForm = new FormGroup('');
      component.additionalInfoForm = new FormGroup('');
      component.isRTSForm = true;
      component.isAddressCorrection = true;
      component.showAdditionalEntryInfo = true;
      component.currentFormStep = FormStep.ADDITIONAL_INFO;
      component.resetAllValuesToDefault();
      expect(component.addExceptionsForm instanceof FormGroup).toBeTrue();
      expect(component.isRTSForm).toBeFalse();
      expect(component.isAddressCorrection).toBeFalse();
      expect(component.showAdditionalEntryInfo).toBeFalse();
      expect(component.currentFormStep).toBe(FormStep.EXCEPTION);
      expect(updateTitleSpy).toHaveBeenCalled();
    });
  });

  describe('onNext', () => {
    function testOnNext(currentStep: FormStep, expectedStep: FormStep | null) {
      const formStepSpy = spyOn(component, 'updateCurrentFormStep');
      component.currentFormStep = currentStep;
      component.onNext();
      if (expectedStep) {
        expect(formStepSpy).toHaveBeenCalledWith(expectedStep);
      }
    }

    describe('Exception Screen', () => {
      it('should go to RTS screen if an RTS combination', () => {
        component.isAddressCorrection = false;
        component.isRTSForm = true;
        testOnNext(FormStep.EXCEPTION, FormStep.RTS);
        expect(
          component.addExceptionsForm.get('originalCustomer')?.enabled,
        ).toBeTrue();
        expect(
          component.addExceptionsForm.get('newCustomer')?.enabled,
        ).toBeTrue();
      });

      it('should go to address correction screen if an Address Correction combination', () => {
        component.isAddressCorrection = true;
        component.isRTSForm = false;
        testOnNext(FormStep.EXCEPTION, FormStep.ADDRESS_CORR);
        expect(
          component.addExceptionsForm.get('originalCustomer')?.enabled,
        ).toBeTrue();
        expect(
          component.addExceptionsForm.get('newCustomer')?.enabled,
        ).toBeTrue();
      });

      it('should go to Additional info screen if one of the tracking numbers is PTN, and NOT RTS screen or Address Correction', () => {
        const createAdditionalInfoSpy = spyOn(
          component,
          'createAdditionalInfoForm',
        );
        component.addExceptionsForm.get('trackingNumbers')?.setValue([
          {
            trackingNumber: '',
            shipperId: '',
            errors: {},
            additionalInfo: { isPtnNumber: true },
          },
        ]);
        component.isAddressCorrection = false;
        component.isRTSForm = false;
        testOnNext(FormStep.EXCEPTION, FormStep.ADDITIONAL_INFO);
        expect(createAdditionalInfoSpy).toHaveBeenCalled();
      });

      it('should call submit if NOT RTS, PTN number, or Address Correction', () => {
        const submitSpy = spyOn(component, 'onSubmit').and.stub();
        component.isAddressCorrection = false;
        component.isRTSForm = false;
        testOnNext(FormStep.EXCEPTION, null);
        expect(submitSpy).toHaveBeenCalled();
      });
    });

    describe('Address Correction Screen', () => {
      it('should go to additional info screen if there is a ptn number', () => {
        const createAdditionalInfoSpy = spyOn(
          component,
          'createAdditionalInfoForm',
        );
        component.addExceptionsForm.get('trackingNumbers')?.setValue([
          {
            trackingNumber: '',
            shipperId: '',
            errors: {},
            additionalInfo: { isPtnNumber: true },
          },
        ]);
        component.isAddressCorrection = false;
        component.isRTSForm = false;
        testOnNext(FormStep.ADDRESS_CORR, FormStep.ADDITIONAL_INFO);
        expect(createAdditionalInfoSpy).toHaveBeenCalled();
      });

      it('should call submit if no ptn numbers', () => {
        const submitSpy = spyOn(component, 'onSubmit').and.stub();
        component.addExceptionsForm.get('trackingNumbers')?.setValue([
          {
            trackingNumber: '',
            shipperId: '',
            errors: {},
            additionalInfo: { isPtnNumber: false },
          },
        ]);
        testOnNext(FormStep.ADDRESS_CORR, null);
        expect(submitSpy).toHaveBeenCalled();
      });
    });

    it('should go to additional info screen if on RTS screen', () => {
      const createAdditionalInfoSpy = spyOn(
        component,
        'createAdditionalInfoForm',
      );
      component.additionalInfoForm = null;
      testOnNext(FormStep.RTS, FormStep.ADDITIONAL_INFO);
      expect(createAdditionalInfoSpy).toHaveBeenCalled();
    });
  });

  describe('navigateBack', () => {
    function testNavigateBack(
      currentStep: FormStep,
      expectedStep: FormStep | null,
    ) {
      const formStepSpy = spyOn(component, 'updateCurrentFormStep');
      component.currentFormStep = currentStep;
      component.navigateBack();
      if (expectedStep) {
        expect(formStepSpy).toHaveBeenCalledWith(expectedStep);
      }
    }

    describe('AdditionalInfoScreen', () => {
      it('should go to back to RTS screen if has RTS screen', () => {
        component.isRTSForm = true;
        testNavigateBack(FormStep.ADDITIONAL_INFO, FormStep.RTS);
      });

      it('should go to back to Address Corr screen if has Address Correct', () => {
        component.isAddressCorrection = true;
        testNavigateBack(FormStep.ADDITIONAL_INFO, FormStep.ADDRESS_CORR);
      });

      it('should go to back to Exceptions Entry if NOT Address Correct or RTS', () => {
        component.isAddressCorrection = false;
        component.isRTSForm = false;
        testNavigateBack(FormStep.ADDITIONAL_INFO, FormStep.EXCEPTION);
      });
    });

    it('should go to exceptions page if somehow back button on exceptions page is pushed', () => {
      testNavigateBack(FormStep.EXCEPTION, FormStep.EXCEPTION);
    });

    it('should disable forms and go back to exceptions screen if on RTS screen', () => {
      testNavigateBack(FormStep.RTS, FormStep.EXCEPTION);
      expect(
        component.addExceptionsForm.get('originalCustomer')?.disabled,
      ).toBeTrue();
      expect(
        component.addExceptionsForm.get('newCustomer')?.disabled,
      ).toBeTrue();
    });

    it('should disable forms and go back to exceptions screen if on Address Correct screen', () => {
      testNavigateBack(FormStep.ADDRESS_CORR, FormStep.EXCEPTION);
      expect(
        component.addExceptionsForm.get('originalCustomer')?.disabled,
      ).toBeTrue();
      expect(
        component.addExceptionsForm.get('newCustomer')?.disabled,
      ).toBeTrue();
    });

    it('should reset all values to default if on summary screen', () => {
      const formStepSpy = spyOn(component, 'resetAllValuesToDefault');
      testNavigateBack(FormStep.SUMMARY, null);
      expect(formStepSpy).toHaveBeenCalled();
    });
  });

  describe('onSubmit', () => {
    it('should call getFormValues, send data to back-end, and then update title and go to summary screen', fakeAsync(() => {
      component.currentUser = MOCK_USER;
      const formValueSpy = spyOn(component, 'getFormValues').and.returnValue(
        {} as ExceptionSubmitRequest,
      );
      component.onSubmit();
      expect(exceptionsServiceSpy.submitException).toHaveBeenCalledWith(
        component.currentUser.location,
        {} as ExceptionSubmitRequest,
      );
      expect(formValueSpy).toHaveBeenCalled();
    }));

    it('should parse form and NOT send to backend if no userlocation', () => {
      component.currentUser = {} as UserAdmin;
      const formValueSpy = spyOn(component, 'getFormValues').and.returnValue(
        {} as ExceptionSubmitRequest,
      );
      component.onSubmit();
      expect(formValueSpy).toHaveBeenCalled();
      expect(exceptionsServiceSpy.submitException).toHaveBeenCalledTimes(0);
    });
  });

  describe('updateCurrentFormStep', () => {
    function testUpdateSteps(step: FormStep, expectedText: string) {
      const formStepSpy = spyOn(component.updateFormSteps, 'emit');
      const updateTitleSpy = spyOn(component.updateTitle, 'emit');
      component.updateCurrentFormStep(step);
      expect(formStepSpy).toHaveBeenCalledWith(step);
      expect(updateTitleSpy).toHaveBeenCalledWith(expectedText);
    }

    it('should set flags properly and emit correct title for RTS screen', () => {
      component.isAddressCorrection = true;
      component.isRTSForm = false;
      testUpdateSteps(FormStep.RTS, CONSTS.RTS_INFO);
      expect(component.isAddressCorrection).toBeFalse();
      expect(component.isRTSForm).toBeTrue();
    });

    it('should set flags properly and emit correct title for Address Correction screen', () => {
      component.isAddressCorrection = false;
      component.isRTSForm = true;
      testUpdateSteps(FormStep.ADDRESS_CORR, COMMON_CONSTS.ADDRESS_CORR);
      expect(component.isAddressCorrection).toBeTrue();
      expect(component.isRTSForm).toBeFalse();
    });

    it('should emit correct title for Additional Info Screen', () => {
      testUpdateSteps(FormStep.ADDITIONAL_INFO, CONSTS.ADDITIONAL_INFO_NEEDED);
    });

    it('should emit correct title for Exception Screen', () => {
      testUpdateSteps(FormStep.EXCEPTION, COMMON_CONSTS.CARD_TITLE);
    });

    it('should emit correct title for Summary Screen', () => {
      testUpdateSteps(FormStep.SUMMARY, CONSTS.PROCESSED);
    });
  });

  describe('createAdditionalInfoForm', () => {
    it('should create additional information form with PtnNumber', () => {
      const trackingNumber: TrackingNumber = {
        originalShipper: '123',
        originalTrackno: '1Z456',
        originalTracknoIs1Z: true,
      };
      component.addExceptionsForm
        .get('trackingNumbersSummary')
        ?.setValue([trackingNumber]);
      component.createAdditionalInfoForm();
      expect(component.additionalInfoForm).toBeDefined();
    });

    it('should create additional information form without PtnNumber', () => {
      const trackingNumber: TrackingNumber = {
        originalShipper: '123',
        originalTrackno: '',
        originalTracknoIs1Z: true,
      };
      component.addExceptionsForm
        .get('trackingNumbersSummary')
        ?.setValue([trackingNumber]);
      component.createAdditionalInfoForm();
      expect(component.additionalInfoForm).toBeDefined();
    });
  });

  describe('getFormValues', () => {
    it('should get form values', () => {
      const result = component.getFormValues();
      expect(result).toBeDefined();
    });
  });
});
