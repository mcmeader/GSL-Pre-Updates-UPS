import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationProfile } from 'src/app/core/models/admin';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ConfigurationComponent } from './configuration.component';

describe('ConfigurationComponent', () => {
  let component: ConfigurationComponent;
  let fixture: ComponentFixture<ConfigurationComponent>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ConfigurationComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'updateLocation',
            'setProfileState$',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfigurationComponent);
    component = fixture.componentInstance;
    component.locationItem = MOCK_LOCATION_PROFILE;
    component.edit = true;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.updateLocation.and.returnValue(
      of({
        code: 200,
        status: 'Success',
        response: {} as LocationProfile,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('initForm', () => {
    it('should initialize form', () => {
      component.ngOnInit();
      expect(component.configurationForm).toBeTruthy();
    });
  });

  describe('submitConfiguration', () => {
    it('should get form data when submitConfig is called', () => {
      const spy = spyOn(component, 'getConfigData');
      component.ngOnInit();
      component.submitLocationProfile();
      fixture.detectChanges();
      expect(spy).toHaveBeenCalled();
      const controls = component.configurationForm.controls;
      Object.keys(controls).forEach((control) => {
        expect(controls[control].value).toBeDefined();
      });
    });
  });

  describe('onIdoChange', () => {
    it('should change ido', () => {
      component.onIdoChange(false);
      expect(component.isIDO).toBeFalse();
    });
  });

  describe('resetConfigForm', () => {
    it('should reset config form', () => {
      component.locationItem = {} as LocationProfile;
      component.resetConfigForm();

      expect(component.configurationForm.pristine).toBeTrue();
      expect(component.configurationForm.value).toEqual({
        dataRetentionDays: '7',
        locationType: '01',
        messagingEnabled: true,
        gioEnabled: true,
        interceptsActive: true,
        byodEnabled: true,
        driverReleaseEnabled: true,
        safePlacePhotoEnabled: true,
        adlActive: true,
        hazmatEnabled: true,
        onRoadPickupEnabled: true,
        onCallPickupProvideReceipt: true,
        fileUploadEnabled: true,
        centerSlicEnabled: false,
        driverLoadVisibility: true,
        handoverVisibility: false,
        edwEtaApiOnlyVisibility: false,
        gtsTimeCardEnabled: true,
        gtsDriverSelected: false,
        supGroupDriver: '',
        sendDataDriverTime: '',
        supGroupLocation: '',
        sendDataLocationTime: '',
        contractorId: '',
        contractorName: '',
        additionalTimeCardFeed: false,
        additionalContractorId: '',
        additionalContractorName: '',
        additionalSupGroup: '',
        additionalSendDataTime: '',
        ido: true,
        startEndLocation: 'Facility',
        breakStart: '1',
        waitTimeDelivery: '1',
        optimizationEnabled: false,
        locationEnd: 'Facility',
        breakEnd: '3',
        waitTimePickup: '6',
        vehicleType: 'Minivan',
        leaveBuildingTime: '09:00',
        breakDuration: '12',
        distanceUnits: 'Kilometers',
        edwEnabled: true,
        followMyDeliveryEnabled: true,
        itineraryReordering: true,
        forecastSmartScanEnabled: false,
        trimbleDispatchPlanning: true,
        latitude: '48.950667783396746',
        longitude: '2.2476892471652667',
        idoType: 'FS2C',
      });
    });

    it('should not reset config form', () => {
      locationServiceSpy.updateLocation.and.returnValue(
        of({
          code: 401,
          status: 'Unauthorized',
          response: {} as LocationProfile,
        }),
      );
      fixture.detectChanges();

      component.locationItem = {} as LocationProfile;
      component.resetConfigForm();
      expect(component.configurationForm.pristine).toBeTrue();
    });
  });

  describe('checkIdoType', () => {
    it('should check ido type for S2C', () => {
      const result = component.checkIdoType('S2C');
      expect(result).toBe('S2CO');
    });

    it('should check ido type for S2CO', () => {
      const result = component.checkIdoType('S2CO');
      expect(result).toBe('S2CO');
    });

    it('should check ido type for Forecast/ S2C', () => {
      const result = component.checkIdoType('Forecast/ S2C');
      expect(result).toBe('FS2C');
    });

    it('should check ido type for FS2C', () => {
      const result = component.checkIdoType('FS2C');
      expect(result).toBe('FS2C');
    });
  });

  describe('checkIdoProperties', () => {
    it('should check IDO properties', () => {
      const result = component.checkIdoProperties();
      expect(result).toBeTrue();
    });
  });

  describe('checkIdoPropsOnAdd', () => {
    it('should check IDO PropsOnAdd', () => {
      component.isIDO = true;
      fixture.detectChanges();

      const result = component.checkIdoPropsOnAdd();
      expect(result).toBe(component.idoComplete);
    });
  });

  describe('checkIdoPropsOnEdit', () => {
    it('should check IDO PropsOnEdit', () => {
      component.isIDO = true;
      component.formDirty = true;
      component.idoComplete = true;
      fixture.detectChanges();

      const result = component.checkIdoPropsOnEdit();
      expect(result).toBeTrue();
    });
  });

  describe('checkLatLongValue', () => {
    it('should check LatLong Value and validate', () => {
      const isValidLatLong = component.checkLatLongValue('12.3');
      expect(isValidLatLong).toBeTrue();
    });
  });
});
