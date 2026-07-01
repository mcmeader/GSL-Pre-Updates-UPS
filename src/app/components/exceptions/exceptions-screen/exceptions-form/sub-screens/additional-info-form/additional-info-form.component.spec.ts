import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { of } from 'rxjs';
import { ServiceLevelResponse } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { CommonExceptionsUtils } from '../../../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION } from '../../exceptions-form.constants';
import { AdditionalInfoFormComponent } from './additional-info-form.component';

describe('AdditionalInfoFormComponent', () => {
  let component: AdditionalInfoFormComponent;
  let fixture: ComponentFixture<AdditionalInfoFormComponent>;
  let exceptionsUtilsSpy: jasmine.SpyObj<CommonExceptionsUtils>;
  let exceptionsServiceSpy: jasmine.SpyObj<ExceptionsScreenService>;

  const MOCK_SERVICE_LEVELS: ServiceLevelResponse = {
    response: {
      serviceTypes: [
        {
          serviceType: '1CT-UPS NEXT DAY AIR',
          code: '',
        },
        {
          serviceType: '1DA-UPS EXPRESS',
          code: '',
        },
        {
          serviceType: '1DA-UPS NEXT DAY AIR',
          code: '',
        },
      ],
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AdditionalInfoFormComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonExceptionsUtils,
          useValue: jasmine.createSpyObj(CommonExceptionsUtils, [
            'getShipperId',
          ]),
        },
        {
          provide: ExceptionsScreenService,
          useValue: jasmine.createSpyObj(ExceptionsScreenService, [
            'getServiceLevels',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openWarningModal']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AdditionalInfoFormComponent);
    exceptionsServiceSpy = TestBed.inject(
      ExceptionsScreenService,
    ) as jasmine.SpyObj<ExceptionsScreenService>;
    exceptionsUtilsSpy = TestBed.inject(
      CommonExceptionsUtils,
    ) as jasmine.SpyObj<CommonExceptionsUtils>;

    component = fixture.componentInstance;
    component.infoForm = new FormGroup({
      value: new FormArray([
        new FormGroup({
          trackingNumber: new FormControl(''),
          shipperId: new FormControl(''),
          rtsTrackingNumber: new FormControl(''),
          rtsShipperId: new FormControl(''),
          selectedServiceLevel: new FormControl(''),
          isRtsNumber: new FormControl(''),
          isPtnNumber: new FormControl(''),
          unknownShipperNumber: new FormControl(''),
        }),
      ]),
    });
    exceptionsServiceSpy.getServiceLevels.and.returnValue(
      of(MOCK_SERVICE_LEVELS),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should get service levels and set data from form', () => {});
  });

  describe('clickButton', () => {
    it('should emit button click', () => {
      const buttonSpy = spyOn(component.buttonClick, 'emit');
      component.clickButton(BUTTON_ACTION.NEXT);
      expect(buttonSpy).toHaveBeenCalled();
    });
  });

  describe('parseShipperNumber', () => {
    it('should correctly parse shipper number from 1Z tracking num', () => {
      component.infoForm = new FormGroup({
        value: new FormArray([
          new FormGroup({
            trackingNo: new FormControl(''),
            shipperId: new FormControl(''),
            rtsTrackingNumber: new FormControl(''),
            rtsShipperId: new FormControl(''),
            selectedServiceLevel: new FormControl(''),
            isRtsNumber: new FormControl(''),
            isPtnNumber: new FormControl(''),
            unknownShipperNumber: new FormControl(''),
          }),
        ]),
      });
      const expectedInfoForm = {
        trackingNo: '',
        shipperId: '',
        rtsTrackingNumber: '',
        rtsShipperId: '123456',
        selectedServiceLevel: '',
        isRtsNumber: '',
        isPtnNumber: '',
        unknownShipperNumber: false,
      };
      exceptionsUtilsSpy.getShipperId.and.returnValue('123456');
      component.parseShipperNumber(0);
      expect(component.infoForm.getRawValue().value[0]).toEqual(
        expectedInfoForm,
      );
    });

    it('should correctly parse shipper number from 1Z tracking num', () => {
      component.infoForm = new FormGroup({
        value: new FormArray([
          new FormGroup({
            trackingNo: new FormControl(''),
            shipperId: new FormControl(''),
            rtsTrackingNumber: new FormControl(''),
            rtsShipperId: new FormControl(''),
            selectedServiceLevel: new FormControl(''),
            isRtsNumber: new FormControl(''),
            isPtnNumber: new FormControl(''),
            unknownShipperNumber: new FormControl(''),
          }),
        ]),
      });
      const expectedInfoForm = {
        trackingNo: '',
        shipperId: '',
        rtsTrackingNumber: '',
        rtsShipperId: '',
        selectedServiceLevel: '',
        isRtsNumber: '',
        isPtnNumber: '',
        unknownShipperNumber: true,
      };
      exceptionsUtilsSpy.getShipperId.and.returnValue(null);
      component.parseShipperNumber(0);
      expect(component.infoForm.getRawValue().value[0]).toEqual(
        expectedInfoForm,
      );
    });
  });
});
