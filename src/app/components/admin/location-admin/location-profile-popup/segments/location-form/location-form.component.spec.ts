import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { LocationService } from '@services/admin/location/location.service';
import {
  MOCK_ALL_COUNTRIES,
  MOCK_LOCATION_PROFILE,
} from '@shared/mock-api-return-values.constants';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { LocationFormComponent } from './location-form.component';
describe('LocationFormComponent', () => {
  let component: LocationFormComponent;
  let fixture: ComponentFixture<LocationFormComponent>;
  let locationServiceSpy: MockedObject<LocationService>;

  const mockTimezones = [{ itemLabel: 'Africa/Abidjan GMT', itemValue: '' }];
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [LocationFormComponent],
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
    ) as MockedObject<LocationService>;
    locationServiceSpy.getAllTimezones.mockReturnValue(
      of({
        code: 200,
        status: 'OK',

        response: mockTimezones,
      }),
    );
    locationServiceSpy.getAllCountries.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          country: MOCK_ALL_COUNTRIES,
        },
      }),
    );
    locationServiceSpy.updateLocation.mockReturnValue(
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
