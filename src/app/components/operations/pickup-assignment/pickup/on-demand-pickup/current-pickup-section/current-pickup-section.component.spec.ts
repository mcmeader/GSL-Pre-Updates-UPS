import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import { RadioGroupChangeEventDetail } from '@ionic/angular';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import { By } from '@angular/platform-browser';
import { ValidateAddressResponse } from 'src/app/core/models/operations/operations-pickup.model';
import { PickupAssignmentsService } from 'src/app/core/services/operations/pickup-assignments/pickup-assignments.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { MOCK_ONDEMAND_PICKUP_DATA } from '../../pickup.constants';
import { CURRENT_PICKUP_CONTROLS } from '../on-demand-pickup.constants';
import { CurrentPickupSectionComponent } from './current-pickup-section.component';

describe('CurrentPickupSectionComponent', () => {
  let component: CurrentPickupSectionComponent;
  let fixture: ComponentFixture<CurrentPickupSectionComponent>;
  let pickupAssignmentsServiceSpy: jasmine.SpyObj<PickupAssignmentsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CurrentPickupSectionComponent],
      providers: [
        FormBuilder,
        {
          provide: PickupAssignmentsService,
          useValue: jasmine.createSpyObj(PickupAssignmentsService, [
            'validateAddress',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CurrentPickupSectionComponent);
    component = fixture.componentInstance;

    component.currentPickupAddressData =
      MOCK_ONDEMAND_PICKUP_DATA.response.currentPickupAddress;
    component.originalAddressData =
      MOCK_ONDEMAND_PICKUP_DATA.response.originalAddress;
    component.parsedAAAAddressData =
      MOCK_ONDEMAND_PICKUP_DATA.response.parsedAAAAddress;
    component.form = new FormGroup({
      [CURRENT_PICKUP_CONTROLS.CUSTOMER_NAME]: new FormControl(['']),
      [CURRENT_PICKUP_CONTROLS.CONTACT]: new FormControl(['']),
      [CURRENT_PICKUP_CONTROLS.STREET_TYPE]: new FormControl(['']),
    });
    component.orderNumber = 'test';
    component.countryCode = 'US';

    pickupAssignmentsServiceSpy = TestBed.inject(
      PickupAssignmentsService,
    ) as jasmine.SpyObj<PickupAssignmentsService>;

    const validateAddressResponse: ValidateAddressResponse = {
      status: '0',
      trkNum: '12',
      address: {
        cnsNa: 'IVA CANADA ACR 12',
        city: 'CHARLOTTETOWN',
        state: 'PE',
        pslCd: 'C1E2A1',
        cnyCd: 'CA',
        latNr: '46.276069',
        lngNr: '-63.143989',
        rmNr: '',
        flrNr: '',
      },
    };
    pickupAssignmentsServiceSpy.validateAddress.and.returnValue(
      of(validateAddressResponse),
    );

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onItemChange', () => {
    it('should update the address fields when address type changes to parsed', () => {
      const event = {
        detail: { value: 'parsed' },
      } as unknown as CustomEvent<RadioGroupChangeEventDetail>;
      spyOn(component, 'fillAddress');

      component.onItemChange(event);
      expect(component.fillAddress).toHaveBeenCalled();
    });
  });

  describe('fillAddress', () => {
    it('should update the address fields when address type changes to original', () => {
      const event = {
        detail: { value: 'original' },
      } as unknown as CustomEvent<RadioGroupChangeEventDetail>;
      spyOn(component, 'fillAddress');

      component.onItemChange(event);
      expect(component.fillAddress).toHaveBeenCalled();
    });

    it('should fill the current address as original when original address is selected', () => {
      component.fillAddress(component.originalAddressData);
      const controls = CURRENT_PICKUP_CONTROLS;

      expect(component.form.get(controls.CUSTOMER_NAME)?.value).toBe(
        'Susan Colling Marks',
      );
      expect(component.form.get(controls.CONTACT)?.value).toBe('1234567890');
    });

    it('should fill the current address as parsed when parsed AAA address is selected', () => {
      component.fillAddress(component.parsedAAAAddressData);
      const controls = CURRENT_PICKUP_CONTROLS;

      expect(component.form.get(controls.CUSTOMER_NAME)?.value).toBe(
        'Susan Colling Marks',
      );
      expect(component.form.get(controls.CONTACT)?.value).toBe('1234567890');
    });

    it('should fill street type when street type is provided', () => {
      const controls = CURRENT_PICKUP_CONTROLS;
      const addressWithStreetType = {
        ...component.parsedAAAAddressData,
        streetType: 'AVE',
      };

      component.fillAddress(addressWithStreetType);

      expect(component.form.get(controls.STREET_TYPE)?.value).toBe('AVE');
    });

    xit('should set max length to 4 for street type field', () => {
      const elements = fixture.debugElement.queryAll(
        By.css('app-form-text-field'),
      );

      const streetTypeField = elements.find(
        (el) =>
          el.componentInstance.control ===
            CURRENT_PICKUP_CONTROLS.STREET_TYPE ||
          el.componentInstance.controlName ===
            CURRENT_PICKUP_CONTROLS.STREET_TYPE,
      );

      expect(streetTypeField).toBeTruthy();
      expect(streetTypeField?.componentInstance.maxLength).toBe(4);
    });
  });

  xdescribe('validate', () => {
    it('should validate', () => {
      component.validate();
      expect(pickupAssignmentsServiceSpy.validateAddress).toHaveBeenCalled();
    });
  });
});
