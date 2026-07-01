import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import {
  MOCK_ALL_COUNTRIES,
  MOCK_LOCATION_PROFILE,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationProfile } from 'src/app/core/models/admin/location-admin.model';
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

  const mockTimezones = [{ itemLabel: 'Africa/Abidjan GMT', itemValue: '' }];
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationFormComponent],
      imports: [],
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
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(LocationFormComponent);
    component = fixture.componentInstance;
    // component.locationItem = mockItem as unknown as LocationProfile;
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
    locationServiceSpy.updateLocation.and.returnValue(
      of({
        code: 200,
        status: 'Success',
        response: MOCK_LOCATION_PROFILE,
      }),
    );

    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  // describe('initForm', () => {
  //   it('should initialize form', () => {
  //     component.ngOnInit();
  //     expect(component.locationForm).toBeTruthy();
  //     expect(component.form).toBeTruthy();
  //   });
  //   it('should set empty form', () => {
  //     component.locationItem = {} as LocationProfile;
  //     component.initForm();
  //     expect(component.locationForm).toBeTruthy();
  //     expect(component.form).toBeTruthy();
  //   });
  // });
  // describe('submitLocationForm', () => {
  //   it('should get form data when submitLocationForm is called', () => {
  //     const spy = spyOn(component, 'getFormData');
  //     component.submitLocationForm();
  //     expect(spy).toHaveBeenCalled();
  //   });

  //   it('should get form data when submitLocationForm is called for enabled edit', () => {
  //     component.edit = true;
  //     const spy = spyOn(component, 'getFormData');
  //     component.submitLocationForm();
  //     expect(spy).toHaveBeenCalled();
  //   });

  //   it('should get form data when submitLocationForm is called for enabled edit', () => {
  //     locationServiceSpy.updateLocation.and.returnValue(
  //       of({
  //         code: 401,
  //         status: 'Unauthorized',
  //         response: MOCK_LOCATION_PROFILE,
  //       }),
  //     );
  //     fixture.detectChanges();

  //     component.edit = true;
  //     const spy = spyOn(component, 'getFormData');
  //     component.submitLocationForm();
  //     expect(spy).toHaveBeenCalled();
  //   });
  // });
  // describe('resetLocationForm', () => {
  //   it('should reset location form', () => {
  //     component.locationItem = {} as LocationProfile;
  //     component.resetLocationForm();
  //     expect(locationServiceSpy.updateLocation).toHaveBeenCalled();
  //   });
  // });

  // describe('subscribeToEditEvents', () => {
  //   it('should subscribe to edit events', () => {
  //     component.subscribeToEditEvents();
  //     expect(component.formDirty).toBeFalse();
  //   });
  // });
});
