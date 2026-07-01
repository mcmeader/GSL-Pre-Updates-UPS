import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { of } from 'rxjs';
import { MOCK_COUNTRY_DATA } from 'src/app/components/admin/location-admin/location-profile-popup/address-form/address-form.constants';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { BUTTON_ACTION } from '../../exceptions-form.constants';
import { RtsFormComponent } from './rts-form.component';

describe('RtsFormComponent', () => {
  let component: RtsFormComponent;
  let fixture: ComponentFixture<RtsFormComponent>;
  let locationSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RtsFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getAllCountries',
            'getCurrentLocation$',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RtsFormComponent);
    component = fixture.componentInstance;
    locationSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationSpy.getAllCountries.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          country: MOCK_COUNTRY_DATA,
        },
      }),
    );
    locationSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    component.form = new FormGroup({
      originalCustomer: new FormGroup({ country: new FormControl('') }),
      newCustomer: new FormGroup({ country: new FormControl('') }),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  xdescribe('ngOnInit', () => {
    it('should set available countries and selectable country list', () => {
      const countryDropdown = MOCK_COUNTRY_DATA.map((value) => {
        return { value: value.isoCode, label: value.isoCode };
      });
      component.ngOnInit();
      expect(component.availableCountries).toBe(MOCK_COUNTRY_DATA);
      expect(component.selectableCountryList).toEqual(countryDropdown);
    });
  });

  xdescribe('clickButton', () => {
    it('should set full country values for address forms and emit click', () => {
      const buttonClickSpy = spyOn(component.buttonClick, 'emit');
      component.form
        .get('originalCustomer')
        ?.get('country')
        ?.setValue(MOCK_COUNTRY_DATA[0].isoCode);
      component.form
        .get('newCustomer')
        ?.get('country')
        ?.setValue(MOCK_COUNTRY_DATA[0].isoCode);
      component.clickButton(BUTTON_ACTION.NEXT);
      expect(
        component.form.get('originalCustomer')?.get('country')?.value,
      ).toEqual(MOCK_COUNTRY_DATA[0]);
      expect(component.form.get('newCustomer')?.get('country')?.value).toEqual(
        MOCK_COUNTRY_DATA[0],
      );
      expect(buttonClickSpy).toHaveBeenCalled();
    });
  });
});
