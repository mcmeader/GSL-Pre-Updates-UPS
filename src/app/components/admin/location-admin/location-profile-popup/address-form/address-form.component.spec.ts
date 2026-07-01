import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ALL_GROUP_DATA } from '../location-profile.constants';
import { AddressFormComponent } from './address-form.component';
import { MOCK_COUNTRY_DATA } from './address-form.constants';

describe('AddressFormComponent', () => {
  let component: AddressFormComponent;
  let fixture: ComponentFixture<AddressFormComponent>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddressFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getAllCountries',
            'getLocationGroups',
            'updateLocation',
            'setProfileState$',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'latLongValidator',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddressFormComponent);
    component = fixture.componentInstance;
    component.locationItem = MOCK_LOCATION_PROFILE;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getAllCountries.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          country: MOCK_COUNTRY_DATA,
        },
      }),
    );
    locationServiceSpy.getLocationGroups.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          locationGroups: ALL_GROUP_DATA,
        },
      }),
    );
    locationServiceSpy.updateLocation.and.returnValue(of());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('initForm', () => {
    it('should initialize form', () => {
      component.locationItem = MOCK_LOCATION_PROFILE;
      component.ngOnInit();
      expect(component.addressForm).toBeTruthy();
    });

    it('should populate currency', () => {
      component.addressForm.get('country')?.setValue('US');
      component.subscribes();
      expect(component.addressForm.get('currency')?.value).toBe('USD');
    });
  });

  describe('submitAddressForm', () => {
    it('should get form data when submitAddressForm is called', () => {
      const spy = spyOn(component, 'getFormData');
      component.ngOnInit();
      component.submitAddressForm();
      fixture.detectChanges();
      expect(spy).toHaveBeenCalled();
      const controls = component.addressForm.controls;
      Object.keys(controls).forEach((control) => {
        expect(controls[control].value).toBeDefined();
      });
    });
    //Fix this
    it('should return the expected values from the form when data is sent to the form', () => {
      component.locationItem = MOCK_LOCATION_PROFILE;
      component.ngOnInit();
      expect(component.addressForm.controls['streetname'].value).toEqual(
        (MOCK_LOCATION_PROFILE.address?.streetnumber
          ? MOCK_LOCATION_PROFILE.address.streetnumber
          : '') +
          ' ' +
          (MOCK_LOCATION_PROFILE.address?.streetprefix
            ? MOCK_LOCATION_PROFILE.address.streetprefix
            : '') +
          ' ' +
          (MOCK_LOCATION_PROFILE.address?.streetname
            ? MOCK_LOCATION_PROFILE.address.streetname
            : '') +
          ' ' +
          (MOCK_LOCATION_PROFILE.address?.streettype
            ? MOCK_LOCATION_PROFILE.address.streettype
            : '') +
          ' ' +
          (MOCK_LOCATION_PROFILE.address?.streetsuffix
            ? MOCK_LOCATION_PROFILE.address?.streetsuffix
            : ''),
      );
      expect(component.addressForm.controls['streetname2'].value).toEqual(
        MOCK_LOCATION_PROFILE.address?.streetname2,
      );
      expect(component.addressForm.controls['pd1'].value).toEqual(
        MOCK_LOCATION_PROFILE.address?.pd1,
      );
      expect(component.addressForm.controls['pd2'].value).toEqual(
        MOCK_LOCATION_PROFILE.address?.pd2,
      );
      expect(component.addressForm.controls['isoCode'].value).toEqual(
        MOCK_LOCATION_PROFILE.address?.isoCode,
      );
      expect(component.addressForm.controls['customername'].value).toEqual(
        MOCK_LOCATION_PROFILE.address?.customername,
      );
      expect(component.addressForm.controls['primaryName'].value).toEqual(
        MOCK_LOCATION_PROFILE.primaryName,
      );
      expect(component.addressForm.controls['secondaryName'].value).toEqual(
        MOCK_LOCATION_PROFILE.secondaryName,
      );
      expect(component.addressForm.controls['primaryEmail'].value).toEqual(
        MOCK_LOCATION_PROFILE.primaryEmail,
      );
      expect(component.addressForm.controls['secondaryEmail'].value).toEqual(
        MOCK_LOCATION_PROFILE.secondaryEmail,
      );
      expect(component.addressForm.controls['primaryPhone'].value).toEqual(
        MOCK_LOCATION_PROFILE.primaryPhone,
      );
      expect(component.addressForm.controls['secondaryPhone'].value).toEqual(
        MOCK_LOCATION_PROFILE.secondaryPhone,
      );
      expect(component.addressForm.controls['latitude'].value).toEqual(
        MOCK_LOCATION_PROFILE.latitude,
      );
      expect(component.addressForm.controls['longitude'].value).toEqual(
        MOCK_LOCATION_PROFILE.longitude,
      );
      expect(component.addressForm.controls['currency'].value).toEqual(
        MOCK_LOCATION_PROFILE.currency,
      );
      expect(component.addressForm.controls['postalCode'].value).toEqual(
        MOCK_LOCATION_PROFILE.address?.postalcode,
      );
    });
  });

  describe('resetAddressForm', () => {
    it('should reset address form', () => {
      component.resetAddressForm();
      expect(locationServiceSpy.updateLocation).toHaveBeenCalled();
    });
  });

  describe('checkLatLongValue', () => {
    it('should check LatLong Value and validate', () => {
      const isValidLatLong = component.checkLatLongValue('12.3');
      expect(isValidLatLong).toBeTrue();
    });
  });

  describe('subscribeToEditEvents', () => {
    it('should subscribe Edit Events when edit is true  ', fakeAsync(() => {
      component.edit = true;
      component.addressForm
        .get('streetname2')
        ?.setValue(MOCK_LOCATION_PROFILE.address?.streetname2);
      component.addressForm.updateValueAndValidity();
      tick(0);
      component.subscribeToEditAddEvents();
      expect(component.addressForm.get('streetname2')?.value).toBe(
        MOCK_LOCATION_PROFILE.address?.streetname2,
      );
    }));
  });
});
