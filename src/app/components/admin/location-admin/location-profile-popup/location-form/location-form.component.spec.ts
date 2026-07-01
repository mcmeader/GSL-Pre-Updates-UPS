import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { MOCK_ALL_COUNTRIES } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationProfile } from 'src/app/core/models/admin';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { LocationFormComponent } from './location-form.component';

describe('LocationFormComponent', () => {
  let component: LocationFormComponent;
  let fixture: ComponentFixture<LocationFormComponent>;
  const mockItem = {
    id: 12345678,
    locationCode: '345678',
    locationName: 'wisconsin',
    pkgSlic: '2222',
    hubSlic: '3345',
    mnemonic: '2345',
    country: 'WE',
    region: 'WA',
    district: 'NY',
    locationSetup: 'OSP Out',
    messagingEnabled: true,
    gioEnabled: false,
    byodEnabled: true,
    idoType: '',
    apiKey: 'false',
    latitude: '',
    longitude: '',
  };
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  const mockTimezones = [
    'Africa/Abidjan GMT',
    'Africa/Accra GMT',
    'Africa/Addis_Ababa GMT+03:00',
    'Africa/Algiers GMT+01:00',
    'Africa/Asmara GMT+03:00',
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getAllTimezones',
            'getAllCountries',
            'updateLocation',
            'setProfileState$',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocationFormComponent);
    component = fixture.componentInstance;
    component.locationItem = mockItem;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getAllTimezones.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: mockTimezones,
      }),
    );
    locationServiceSpy.getAllCountries.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          country: MOCK_ALL_COUNTRIES,
        },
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
      expect(component.locationForm).toBeTruthy();
      expect(component.form).toBeTruthy();
    });
    it('should set empty form', () => {
      component.locationItem = {} as LocationProfile;
      component.initForm();
      expect(component.locationForm).toBeTruthy();
      expect(component.form).toBeTruthy();
    });
  });

  describe('submitLocationForm', () => {
    it('should get form data when submitLocationForm is called', () => {
      const spy = spyOn(component, 'getFormData');
      component.submitLocationForm();
      expect(spy).toHaveBeenCalled();
    });

    xit('should get form data when submitLocationForm is called for enabled edit', () => {
      component.edit = true;
      const spy = spyOn(component, 'getFormData');
      component.submitLocationForm();
      expect(spy).toHaveBeenCalled();
    });

    it('should get form data when submitLocationForm is called for enabled edit', () => {});
  });

  xdescribe('resetLocationForm', () => {
    it('should reset location form', () => {
      component.locationItem = {} as LocationProfile;
      component.resetLocationForm();
      expect(locationServiceSpy.updateLocation).toHaveBeenCalled();
    });
  });
});
