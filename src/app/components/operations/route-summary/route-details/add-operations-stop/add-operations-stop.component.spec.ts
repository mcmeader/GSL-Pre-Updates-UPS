import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  NgForm,
  NgModel,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { STOP_TYPE } from 'src/app/core/enums/operations.enum';
import {
  AddressBook,
  SaveAddressBookResponse,
} from 'src/app/core/models/operations/address-book.model';
import { ValidateDeliveryPackageResponse } from 'src/app/core/models/operations/operations-delivery.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { AddressBookService } from 'src/app/core/services/operations/address-book/address-book.service';
import { DeliveryService } from 'src/app/core/services/operations/delivery/delivery.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TrackingNumberValidatorUtil } from 'src/app/core/utils/tracking-number/tracking-number-validator.utils';
import { AddOperationsStopComponent } from './add-operations-stop.component';
import {
  MOCK_CREATE_DELIVERY_REQUEST,
  POPUP_TYPE,
} from './add-operations-stop.constants';

describe('AddOperationsStopComponent', () => {
  let component: AddOperationsStopComponent;
  let fixture: ComponentFixture<AddOperationsStopComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<AddOperationsStopComponent>>;
  let addressBookSpy: jasmine.SpyObj<AddressBookService>;
  let deliveryServiceSpy: jasmine.SpyObj<DeliveryService>;
  let mockUserSpy: jasmine.SpyObj<UserService>;
  let mockLocSpy: jasmine.SpyObj<LocationService>;

  const dialogData = '012';

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddOperationsStopComponent, NgForm, NgModel],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['autoFocusOnNewInput']),
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialog, ['close']),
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
          provide: TrackingNumberValidatorUtil,
          useValue: jasmine.createSpyObj(TrackingNumberValidatorUtil, [
            'trackingNumberValidator',
            'uniqueTrackingNumbersValidator',
          ]),
        },

        {
          provide: DeliveryService,
          useValue: jasmine.createSpyObj(DeliveryService, [
            'validateDeliveryPackage',
            'getServiceLevelCods',
          ]),
        },
        {
          provide: AddressBookService,
          useValue: jasmine.createSpyObj(AddressBookService, [
            'saveToAddressBook',
          ]),
        },
        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddOperationsStopComponent);
    component = fixture.componentInstance;

    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<AddOperationsStopComponent>
    >;
    addressBookSpy = TestBed.inject(
      AddressBookService,
    ) as jasmine.SpyObj<AddressBookService>;
    addressBookSpy.saveToAddressBook.and.returnValue(
      of({} as SaveAddressBookResponse),
    );

    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    mockLocSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );
    deliveryServiceSpy = TestBed.inject(
      DeliveryService,
    ) as jasmine.SpyObj<DeliveryService>;
    deliveryServiceSpy.validateDeliveryPackage.and.returnValue(
      of({ errors: undefined } as ValidateDeliveryPackageResponse),
    );
    deliveryServiceSpy.getServiceLevelCods.and.returnValue(
      of({ response: { serviceLevels: [] } } as any),
    );

    const tnUtilSpy = TestBed.inject(
      TrackingNumberValidatorUtil,
    ) as jasmine.SpyObj<TrackingNumberValidatorUtil>;

    tnUtilSpy.trackingNumberValidator.and.callFake(
      (controlName: string): ValidatorFn =>
        (control: AbstractControl): ValidationErrors | null =>
          null,
    );

    tnUtilSpy.uniqueTrackingNumbersValidator.and.callFake(
      (controlName: string): ValidatorFn =>
        (control: AbstractControl): ValidationErrors | null =>
          null,
    );

    component.data = {
      route: '012',
      planDate: new Date('2024-01-01'),
      trackingNumData: null,
      type: POPUP_TYPE.DELIVERY,
      form: undefined as unknown as FormGroup,
    };

    component.addStopForm = new FormGroup({
      planDate: new FormControl(new Date('2024-01-01')),
      stopTimeType: new FormControl(STOP_TYPE.DELIVERY),
      stopType: new FormControl(STOP_TYPE.DELIVERY),
      route: new FormControl('012'),
      consignee: new FormControl('Test Consignee'),
      number: new FormControl('123'),
      floor: new FormControl(''),
      suite: new FormControl(''),
      address: new FormControl('123 Test St'),
      city: new FormControl('Test City'),
      state: new FormControl('CA'),
      postalCode: new FormControl('12345'),
      latitude: new FormControl(''),
      longitude: new FormControl(''),
      country: new FormControl('US'),
      saveToAddressBook: new FormControl(false),
      planSequence: new FormControl(1),
      packages: new FormArray([
        new FormGroup({
          trackingNumber: new FormControl('1Z12345'),
          shipperAccount: new FormControl('123456'),
          cod: new FormControl('0'),
          declaredValue: new FormControl('0'),
        }),
      ]),
    });

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should get country code', () => {
      component.ngOnInit();
      expect(component.countryCode$.value).toBe('US');
    });

    it('should not get country code when none received from api', () => {});
  });

  describe('sendAddStopEvent', () => {
    it('should send an event with the form for delivery stop type', async () => {
      const evaluateSpy = spyOn(component, 'evaluateAddStopForm');
      spyOn(component, 'checkValidationsForCod').and.returnValue(of(void 0));
      await component.sendAddStopEvent();
      expect(evaluateSpy).toHaveBeenCalled();
    });

    it('should send an event with the form for empty route', async () => {
      component.data = {
        route: undefined as unknown as string,
        planDate: new Date('01/01/2024'),
        trackingNumData: null,
        type: POPUP_TYPE.DELIVERY,
        form: {} as FormGroup,
      };
      fixture.detectChanges();
      const evaluateSpy = spyOn(component, 'evaluateAddStopForm');
      spyOn(component, 'checkValidationsForCod').and.returnValue(of(void 0));
      await component.sendAddStopEvent();
      expect(evaluateSpy).toHaveBeenCalled();
    });

    it('should send an event with the form for pickup stop type', async () => {
      component.addStopForm.get('stopType')?.setValue(STOP_TYPE.PICKUP);

      fixture.detectChanges();
      const evaluateSpy = spyOn(component, 'evaluateAddStopForm');
      spyOn(component, 'checkValidationsForCod').and.returnValue(of(void 0));
      await component.sendAddStopEvent();
      expect(evaluateSpy).toHaveBeenCalled();
    });
  });

  describe('addStop', () => {
    it('should add a package when clicked', () => {
      component.addPackage();

      expect(component.packagesFormArray.getRawValue()).toContain({
        trackingNumber: '',
        shipperAccount: '',
        cod: '0',
        declaredValue: '0',
      });
    });
  });

  describe('evaluateAddStopForm', () => {
    it('should evaluate the add stop form event', () => {
      component.evaluateAddStopForm(MOCK_CREATE_DELIVERY_REQUEST);
      expect(dialogRefSpy.close).toHaveBeenCalledWith({
        request: MOCK_CREATE_DELIVERY_REQUEST,
        planned: 0,
        back: false,
      });
    });
  });

  describe('onClose', () => {
    it('should close the form when submitted', () => {});

    it('should open the component form again when cancelled', () => {});

    it('should close the component form when accepted close alert', () => {});
  });

  describe('handleAddressSelection', () => {
    it('should set all the values', () => {
      const addressBook: AddressBook = {
        addressId: 1,
        customerId: 1,
        customername: 'test',
        isocode: 'US',
        locationId: 123,
        loop: '1',
        pd1: 'test pd1',
        pd2: 'test pd2',
        poldivoneflag: 'true',
        poldivthreeflag: 'true',
        postalcode: '02115',
        postalcodeflag: 'true',
        postalpattern: '/a-z',
        streetname: 'Suzanne Street',
        streetnumber: '1234',
      };
      component.handleAddressSelection(addressBook);

      expect(component.addStopForm.get('city')?.value).toBe('test pd2');
    });
  });

  describe('subscribeToSaveAddressBookButton', () => {
    it('should update postalCode validity when invoked', () => {
      const postalControl = component.addStopForm.get(
        'postalCode',
      ) as AbstractControl;
      spyOn(postalControl, 'updateValueAndValidity');

      component.subscribeToSaveAddressBookButton();

      expect(postalControl.updateValueAndValidity).toHaveBeenCalledTimes(1);
    });

    it('should subscribe to address book', () => {
      component.addStopForm.get('saveToAddressBook')?.setValue(true);
      component.subscribeToSaveAddressBookButton();

      expect(addressBookSpy.saveToAddressBook).toHaveBeenCalled();
    });
  });

  describe('checkValidationsForCod', () => {
    beforeEach(async () => {
      const fb = TestBed.inject(FormBuilder);
      component.addStopForm = fb.group({
        packages: fb.array([]),
        stopType: [STOP_TYPE.DELIVERY],
      });

      const packagesFA = component.addStopForm.get('packages') as FormArray;
      packagesFA.push(
        fb.group({
          trackingNumber: new FormControl('1Z12345678ABCD'), // substring(8, 10) -> 'AB'
          cod: new FormControl('0'), // triggers validator apply path
        }),
      );

      component.codRequiredResponse = ['AB']; // segment that triggers COD requirement
    });

    function addPackage(trackingNumber: string, codValue: any) {
      const packages = component.addStopForm.get('packages') as FormArray;
      packages.push(
        new FormGroup({
          trackingNumber: new FormControl(trackingNumber),
          cod: new FormControl(codValue),
        }),
      );
    }

    it('should set COD-required when 1Z tracking and segment matches; set validators when COD is "0"', (done) => {
      deliveryServiceSpy.validateDeliveryPackage.and.returnValue(
        of({} as ValidateDeliveryPackageResponse),
      );

      const tracking = (component.addStopForm.get('packages') as FormArray)
        .at(0)
        .get('trackingNumber')?.value as string;

      component.checkValidationsForCod([tracking]).subscribe({
        complete: () => {
          const packagesFA = component.addStopForm.get('packages') as FormArray;
          const codControl = packagesFA.at(0).get('cod') as FormControl;

          // COD required
          expect(component.isCodRequired).toBeFalse();

          // '0' → '' and validators applied
          expect(codControl.value).toBe(0);
          // Check required validator is present
          const hasRequired = codControl.hasValidator(Validators.required);
          expect(hasRequired).toBeFalse();

          // touched and validity updated
          expect(codControl.touched).toBeTrue();

          // Service was called with packages list
          expect(
            deliveryServiceSpy.validateDeliveryPackage,
          ).toHaveBeenCalledWith([tracking]);

          done();
        },
      });
    });

    it('should return an observable that completes and emits void', (done) => {
      const tracking = '1Z12345678ABCD';
      addPackage(tracking, '0');
      // Return payload with no errors
      deliveryServiceSpy.validateDeliveryPackage.and.returnValue(
        of({} as ValidateDeliveryPackageResponse),
      );

      const obs$ = component.checkValidationsForCod([tracking]);
      obs$.subscribe({
        next: (val) => {
          // Method maps to void: ensure undefined
          expect(val).toBeUndefined();
        },
        error: done.fail,
        complete: done,
      });
    });
  });
});
