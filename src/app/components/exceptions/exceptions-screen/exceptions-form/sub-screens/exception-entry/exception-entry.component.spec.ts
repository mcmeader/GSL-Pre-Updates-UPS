import { ChangeDetectorRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';

import { MatDialog } from '@angular/material/dialog';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { CommonExceptionsUtils } from '../../../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION } from '../../exceptions-form.constants';
import { ExceptionEntryComponent } from './exception-entry.component';

describe('ExceptionEntryComponent', () => {
  let component: ExceptionEntryComponent;
  let fixture: ComponentFixture<ExceptionEntryComponent>;
  let exceptionsServiceSpy: jasmine.SpyObj<ExceptionsScreenService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let mockLocSpy: jasmine.SpyObj<LocationService>;

  const MOCK_EVENT_TYPES = {
    code: 200,
    status: '',
    response: {
      eventTypes: [
        { eventType: 'N3 - DAMAGE' },
        { eventType: 'N1 - INC ADDRESS' },
        { eventType: 'N2 - BREAKDOWN' },
      ],
    },
  };

  const MOCK_REASONS = {
    code: 200,
    status: '',
    response: {
      reasons: [
        { reason: '23 - MECHANICAL FAILURE ON RAILROAD FLATCAR' },
        { reason: '15 - TRAIN DERAILMENT' },
        { reason: '16 - BREAKDOWN ON PROPERTY' },
      ],
    },
  };

  const MOCK_STATUS = {
    code: 200,
    status: '',
    response: {
      statuses: [
        { status: 'BQ - NO ONE ANSWERED PHONE WHEN UPS CALLED' },
        { status: "BF - UNDELIVERABLE INT'L PACKAGE, ISRG CALLED" },
        { status: 'BR - MESSAGE LEFT FOR RECEIVER' },
      ],
    },
  };

  const MOCK_RESOLUTIONS = {
    code: 200,
    status: '',
    response: {
      resolutions: [
        { resolution: '77 - FORWARDED TO DESTINATION' },
        { resolution: '02 - DELIVERY RESCHEDULED' },
        { resolution: 'B7 - SHIPMENT SEIZED BY CUSTOMS' },
      ],
    },
  };

  const MOCK_VALIDATE_SUBMIT = {
    response: {
      showFutureDate: false,
      showAddressCorrScreen: false,
      showRTSAddInfoScreen: false,
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExceptionEntryComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'lockUpdateLoadingModal',
          ]),
        },
        {
          provide: CommonExceptionsUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['initializeForm']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentLocation$']),
        },
        {
          provide: ExceptionsScreenService,
          useValue: jasmine.createSpyObj(ExceptionsScreenService, [
            'getExceptionEventTypes',
            'getExceptionReasons',
            'getExceptionStatuses',
            'getExceptionResolutions',
            'getValidateSubmit',
          ]),
        },

        ChangeDetectorRef,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExceptionEntryComponent);
    component = fixture.componentInstance;
    exceptionsServiceSpy = TestBed.inject(
      ExceptionsScreenService,
    ) as jasmine.SpyObj<ExceptionsScreenService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    exceptionsServiceSpy.getExceptionEventTypes.and.returnValue(
      of(MOCK_EVENT_TYPES),
    );
    exceptionsServiceSpy.getExceptionReasons.and.returnValue(of(MOCK_REASONS));
    exceptionsServiceSpy.getExceptionStatuses.and.returnValue(of(MOCK_STATUS));
    exceptionsServiceSpy.getExceptionResolutions.and.returnValue(
      of(MOCK_RESOLUTIONS),
    );
    exceptionsServiceSpy.getValidateSubmit.and.returnValue(
      of(MOCK_VALIDATE_SUBMIT),
    );
    component.currentUser = MOCK_USER;
    component.addExceptionsForm = new FormGroup({
      eventType: new FormControl(''),
      reason: new FormControl(''),
      type: new FormControl(''),
      select: new FormControl(''),
      remarks: new FormControl(''),
      currentTrackingNumber: new FormControl(''),
      trackingNumbers: new FormControl([]),
      trackingNumbersSummary: new FormControl(''),
      originalCustomer: new FormControl(''),
      newCustomer: new FormControl(''),
      showFutureDate: new FormControl(''),
      showAddressCorrScreen: new FormControl(''),
      showRTSAddInfoScreen: new FormControl(''),
    });
    mockLocSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should get and sort all dropdown values if reloading page', () => {
      component.addExceptionsForm.markAsDirty();
      component.addExceptionsForm.setValue({
        eventType: 'N1 - INC ADDRESS',
        reason: '15 - TRAIN DERAILMENT',
        type: '',
        select: '',
        remarks: '',
        currentTrackingNumber: '',
        trackingNumbers: '',
        trackingNumbersSummary: '',
        originalCustomer: '',
        newCustomer: '',
        showFutureDate: '',
        showAddressCorrScreen: '',
        showRTSAddInfoScreen: '',
      });
      component.showAdditionalInfo = false;
      component.selectedEvent = '';
      component.selectedReason = '';
      component.eventTypeOptions = [];
      component.reasonOptions = [];
      component.statusOptions = [];
      component.resolutionOptions = [];

      component.ngOnInit();
      expect(commonUtilSpy.lockUpdateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.lockUpdateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(component.showAdditionalInfo).toBeTrue();
      expect(component.selectedEvent).toEqual('N1');
      expect(component.eventTypeOptions).toEqual([
        { label: 'N1 - INC ADDRESS', value: 'N1 - INC ADDRESS' },
        { label: 'N2 - BREAKDOWN', value: 'N2 - BREAKDOWN' },
        { label: 'N3 - DAMAGE', value: 'N3 - DAMAGE' },
      ]);
      expect(component.selectedReason).toEqual('15');
      expect(component.reasonOptions).toEqual([
        { label: '15 - TRAIN DERAILMENT', value: '15 - TRAIN DERAILMENT' },
        {
          label: '16 - BREAKDOWN ON PROPERTY',
          value: '16 - BREAKDOWN ON PROPERTY',
        },
        {
          label: '23 - MECHANICAL FAILURE ON RAILROAD FLATCAR',
          value: '23 - MECHANICAL FAILURE ON RAILROAD FLATCAR',
        },
      ]);
      expect(component.statusOptions).toEqual([
        {
          label: "BF - UNDELIVERABLE INT'L PACKAGE, ISRG CALLED",
          value: "BF - UNDELIVERABLE INT'L PACKAGE, ISRG CALLED",
        },
        {
          label: 'BQ - NO ONE ANSWERED PHONE WHEN UPS CALLED',
          value: 'BQ - NO ONE ANSWERED PHONE WHEN UPS CALLED',
        },
        {
          label: 'BR - MESSAGE LEFT FOR RECEIVER',
          value: 'BR - MESSAGE LEFT FOR RECEIVER',
        },
      ]);
      expect(component.resolutionOptions).toEqual([
        {
          label: '02 - DELIVERY RESCHEDULED',
          value: '02 - DELIVERY RESCHEDULED',
        },
        {
          label: '77 - FORWARDED TO DESTINATION',
          value: '77 - FORWARDED TO DESTINATION',
        },
        {
          label: 'B7 - SHIPMENT SEIZED BY CUSTOMS',
          value: 'B7 - SHIPMENT SEIZED BY CUSTOMS',
        },
      ]);
    });

    it('should get and sort event types if loading page for first time', () => {
      component.addExceptionsForm.markAsPristine();
      component.selectedEvent = '';
      component.eventTypeOptions = [];
      component.ngOnInit();
      expect(component.eventTypeOptions).toEqual([
        { label: 'N1 - INC ADDRESS', value: 'N1 - INC ADDRESS' },
        { label: 'N2 - BREAKDOWN', value: 'N2 - BREAKDOWN' },
        { label: 'N3 - DAMAGE', value: 'N3 - DAMAGE' },
      ]);
      expect(component.selectedEvent).toEqual('N1');
    });
  });

  describe('updateEventType', () => {
    xit('should clear future date and not get reasons if event code is same as already selected code', () => {
      const clearDateSpy = spyOn(component, 'clearFutureDate');
      component.reasonOptions = [{ label: '', value: '' }];
      component.selectedEvent = 'N1';
      component.updateEventType('N1');
      expect(clearDateSpy).toHaveBeenCalled();
      expect(component.reasonOptions).toEqual([]);
      expect(exceptionsServiceSpy.getExceptionReasons).toHaveBeenCalledTimes(0);
    });

    xit('should clear future date,reason status dropdowns, get reasons if event code is not same as already selected code', () => {
      const clearDateSpy = spyOn(component, 'clearFutureDate');
      const clearReasonStatusDropdownsSpy = spyOn(
        component,
        'clearReasonStatusDropdowns',
      );
      component.reasonOptions = [];
      component.selectedEvent = 'N2';
      component.updateEventType('N1');
      expect(clearDateSpy).toHaveBeenCalled();
      expect(component.reasonOptions).toEqual([
        { label: '15 - TRAIN DERAILMENT', value: '15 - TRAIN DERAILMENT' },
        {
          label: '16 - BREAKDOWN ON PROPERTY',
          value: '16 - BREAKDOWN ON PROPERTY',
        },
        {
          label: '23 - MECHANICAL FAILURE ON RAILROAD FLATCAR',
          value: '23 - MECHANICAL FAILURE ON RAILROAD FLATCAR',
        },
      ]);
      expect(component.selectedEvent).toEqual('N1');
      expect(clearReasonStatusDropdownsSpy).toHaveBeenCalled();
    });
  });

  describe('clearReasonStatusDropdowns', () => {
    xit('should clear all options for status dropdowns', () => {
      component.addExceptionsForm.get('reason')?.setValue('test reason');
      component.addExceptionsForm.get('type')?.setValue('test type');
      component.addExceptionsForm.get('select')?.setValue('test select');
      component.addExceptionsForm
        .get('trackingNumbers')
        ?.setValue(['test select']);

      component.clearReasonStatusDropdowns();
      expect(component.addExceptionsForm.get('reason')?.value).toBe(null);
      expect(component.addExceptionsForm.get('type')?.value).toBe(null);
      expect(component.addExceptionsForm.get('select')?.value).toBe(null);
    });
  });

  describe('clearStatusDropdowns', () => {
    xit('should clear all options for status dropdowns', () => {
      component.addExceptionsForm.get('type')?.setValue('test type');
      component.addExceptionsForm.get('select')?.setValue('test select');
      component.addExceptionsForm
        .get('trackingNumbers')
        ?.setValue(['test select']);

      component.clearStatusDropdowns();
      expect(component.addExceptionsForm.get('type')?.value).toBe(null);
      expect(component.addExceptionsForm.get('select')?.value).toBe(null);
    });
  });

  describe('updateReason', () => {
    it('should clear future date and not get status and resolution if reason code is same as already selected code', () => {
      const clearDateSpy = spyOn(component, 'clearFutureDate');
      component.resolutionOptions = [{ label: '', value: '' }];
      component.statusOptions = [{ label: '', value: '' }];
      component.selectedReason = 'N1';
      component.updateReason('N1');
      expect(clearDateSpy).toHaveBeenCalled();
      expect(component.reasonOptions).toEqual([]);
      expect(component.statusOptions).toEqual([]);
      expect(exceptionsServiceSpy.getExceptionStatuses).toHaveBeenCalledTimes(
        0,
      );
      expect(exceptionsServiceSpy.getExceptionReasons).toHaveBeenCalledTimes(0);
    });

    it('should clear future date, clear status dropdowns, and get reasons if event code is not same as already selected code', () => {
      const clearDateSpy = spyOn(component, 'clearFutureDate');
      const clearStatusDropdownsSpy = spyOn(component, 'clearStatusDropdowns');
      component.statusOptions = [];
      component.resolutionOptions = [];
      component.selectedReason = 'N2';
      component.updateReason('N1');
      expect(clearDateSpy).toHaveBeenCalled();
      expect(component.statusOptions).toEqual([
        {
          label: "BF - UNDELIVERABLE INT'L PACKAGE, ISRG CALLED",
          value: "BF - UNDELIVERABLE INT'L PACKAGE, ISRG CALLED",
        },
        {
          label: 'BQ - NO ONE ANSWERED PHONE WHEN UPS CALLED',
          value: 'BQ - NO ONE ANSWERED PHONE WHEN UPS CALLED',
        },
        {
          label: 'BR - MESSAGE LEFT FOR RECEIVER',
          value: 'BR - MESSAGE LEFT FOR RECEIVER',
        },
      ]);
      expect(component.resolutionOptions).toEqual([
        {
          label: '02 - DELIVERY RESCHEDULED',
          value: '02 - DELIVERY RESCHEDULED',
        },
        {
          label: '77 - FORWARDED TO DESTINATION',
          value: '77 - FORWARDED TO DESTINATION',
        },
        {
          label: 'B7 - SHIPMENT SEIZED BY CUSTOMS',
          value: 'B7 - SHIPMENT SEIZED BY CUSTOMS',
        },
      ]);
      expect(component.selectedReason).toEqual('N1');
      expect(clearStatusDropdownsSpy).toHaveBeenCalled();
    });
  });

  describe('updateStatusResolutionRadio', () => {
    xit('should clear future date, hide additional info and reset select value', () => {
      const clearDateSpy = spyOn(component, 'clearFutureDate');
      component.addExceptionsForm.get('select')?.setValue('test');
      component.currentTrackingNumber.setValue('test');
      component.updateStatusResolutionRadio();
      expect(clearDateSpy).toHaveBeenCalled();
      expect(component.addExceptionsForm.get('select')?.value).toBe(null);
      expect(component.currentTrackingNumber.value).toBe(null);
    });
  });

  describe('updateStatusResolution', () => {
    xit('should clear future date, show additional info, and call getSubmitDestination', () => {
      const clearDateSpy = spyOn(component, 'clearFutureDate');
      const clearSubmitDestinationSpy = spyOn(
        component,
        'getSubmitDestination',
      );
      component.showAdditionalInfo = false;
      component.updateStatusResolution();
      expect(clearSubmitDestinationSpy).toHaveBeenCalled();
      expect(clearDateSpy).toHaveBeenCalled();
      expect(component.showAdditionalInfo).toBeTrue();
    });
  });

  describe('clickButton', () => {
    it('should emit button click', () => {
      const buttonSpy = spyOn(component.buttonClick, 'emit');
      component.clickButton(BUTTON_ACTION.NEXT);
      expect(buttonSpy).toHaveBeenCalled();
    });
  });
});
