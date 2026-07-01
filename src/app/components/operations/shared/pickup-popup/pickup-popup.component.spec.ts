import { DatePipe } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { PickupAssignmentsService } from 'src/app/core/services/operations/pickup-assignments/pickup-assignments.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { OperationsUtils } from 'src/app/core/utils/operations/operations.utils';
import { PICKUPS } from '../../pickup-assignment/pickup/scheduled-pickup/scheduled-pickup.constants';
import { PickupPopupComponent } from './pickup-popup.component';

describe('PickupPopupComponent', () => {
  let component: PickupPopupComponent;
  let fixture: ComponentFixture<PickupPopupComponent>;
  let mockLocationService: jasmine.SpyObj<LocationService>;
  let mockUserService: jasmine.SpyObj<UserService>;
  let mockPickupAssignmentsService: jasmine.SpyObj<PickupAssignmentsService>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PickupPopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        DatePipe,
        {
          provide: PickupAssignmentsService,
          useValue: jasmine.createSpyObj(PickupAssignmentsService, [
            'validateAddress',
          ]),
        },
        {
          provide: OperationsUtils,
          useValue: jasmine.createSpyObj(OperationsUtils, ['getUniqueValues']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'isStateProvinceOptional',
            'openExitModal',
            'autoCapitalize',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PickupPopupComponent);
    component = fixture.componentInstance;

    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;

    mockLocationService = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocationService.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    mockUserService = TestBed.inject(
      UserService,
    ) as jasmine.SpyObj<UserService>;
    mockUserService.getCurrentUser$.and.returnValue(of(MOCK_USER));

    mockPickupAssignmentsService = TestBed.inject(
      PickupAssignmentsService,
    ) as jasmine.SpyObj<PickupAssignmentsService>;

    mockPickupAssignmentsService.validateAddress.and.returnValue(
      of({
        status: '0',
        trkNum: '',
        address: {
          cnsNa: '',
          latNr: '45.123',
          lngNr: '-79.222',
        },
      }),
    );

    fixture.componentRef.setInput('routes', ['A', 'A', 'B']);
    fixture.componentRef.setInput('countryCode', 'US');
    component.currentUser = MOCK_USER;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should create daysAssigned on init', () => {
      component.ngOnInit();

      expect(component.daysAssigned).toEqual({
        sunday: false,
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
      });
    });
  });

  describe('initializeForm', () => {
    it('should build form on init', () => {
      component.initializeForm();

      expect(component.pickupForm.get(PICKUPS.CUSTOMER_NAME)).toBeTruthy();
      expect(
        component.pickupForm.get(PICKUPS.POSTAL_CODE)?.validator,
      ).toBeTruthy();
    });
  });

  describe('subscribeToOnDemandPickup', () => {
    it('should enable and disable controls when toggling OnDemandPickup', () => {
      component.initializeForm();
      component.subscribeToOnDemandPickup();

      const ctrl = component.pickupForm.get(PICKUPS.ON_DEMAND_PICKUP);
      ctrl?.setValue(true);

      expect(
        component.pickupForm.get(PICKUPS.PICKUP_REQUEST_NUMBER)?.enabled,
      ).toBeTrue();
      expect(component.pickupForm.get(PICKUPS.ROUTE)?.disabled).toBeTrue();
      expect(
        component.pickupForm.get(PICKUPS.DAYS_ASSIGNED)?.disabled,
      ).toBeTrue();

      ctrl?.setValue(false);

      expect(component.pickupForm.get(PICKUPS.ROUTE)?.enabled).toBeTrue();
      expect(
        component.pickupForm.get(PICKUPS.DAYS_ASSIGNED)?.enabled,
      ).toBeTrue();
    });
  });

  describe('subscribeToDaysAssigned', () => {
    it('should set required error if no days selected', () => {
      component.initializeForm();
      component.subscribeToDaysAssigned();

      component.pickupForm.get(PICKUPS.DAYS_ASSIGNED)?.setValue({
        sunday: false,
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
      });

      expect(component.pickupForm.get(PICKUPS.DAYS_ASSIGNED)?.errors).toEqual({
        required: true,
      });
    });
  });

  describe('onSubmit', () => {
    it('should emit full form value on submit', () => {
      component.initializeForm();

      const spy = spyOn(component.submitFormEvent, 'emit');
      const raw = component.pickupForm.getRawValue();

      component.onSubmit();

      expect(spy).toHaveBeenCalledWith(raw);
    });
  });

  describe('validate', () => {
    it('should call validateAddress and set lat/lng when status=0', () => {
      component.initializeForm();

      component.validate();

      expect(mockPickupAssignmentsService.validateAddress).toHaveBeenCalled();
      expect(component.validatedLatNr).toBe('45.123');
      expect(component.validatedLngNr).toBe('-79.222');
    });
  });

  describe('clickExit', () => {
    it('should call openExitModal with correct parameters', () => {
      component.initializeForm();

      component.pickupForm.markAsDirty();

      component.clickExit();

      expect(mockCommonUtils.openExitModal).toHaveBeenCalledWith(true);
    });
  });

  describe('daysAssignedUpdated', () => {
    it('should update daysAssigned and mark form dirty', () => {
      component.initializeForm();

      const spy = spyOn(component.pickupForm, 'markAsDirty');

      const newDays = {
        sunday: true,
        monday: false,
        tuesday: false,
        wednesday: false,
        thursday: false,
        friday: false,
        saturday: false,
      };

      component.daysAssignedUpdated(newDays);

      expect(component.pickupForm.get(PICKUPS.DAYS_ASSIGNED)?.value).toEqual(
        newDays,
      );
      expect(spy).toHaveBeenCalled();
    });
  });
});
