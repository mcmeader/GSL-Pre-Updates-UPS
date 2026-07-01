import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl, FormGroup } from '@angular/forms';
import { MatChipInputEvent } from '@angular/material/chips';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import {
  AddToBatchRequestBody,
  AddToBatchResponseBody,
  FormTrackingNumber,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { CommonExceptionsUtils } from '../../../../../shared/common-utils/common-exceptions.utils';
import { EnterShipperComponent } from '../enter-shipper/enter-shipper.component';
import { EnterTrackingNumberComponent } from './enter-tracking-number.component';

describe('EnterTrackingNumberComponent', () => {
  let component: EnterTrackingNumberComponent;
  let fixture: ComponentFixture<EnterTrackingNumberComponent>;
  let exceptionsServiceSpy: jasmine.SpyObj<ExceptionsScreenService>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EnterTrackingNumberComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CommonExceptionsUtils,
          useValue: jasmine.createSpyObj(CommonExceptionsUtils, [
            'checkAddToBatchErrors',
            'getShipperId',
          ]),
        },
        {
          provide: ExceptionsScreenService,
          useValue: jasmine.createSpyObj(ExceptionsScreenService, [
            'addToBatch',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(EnterTrackingNumberComponent);
    component = fixture.componentInstance;
    exceptionsServiceSpy = TestBed.inject(
      ExceptionsScreenService,
    ) as jasmine.SpyObj<ExceptionsScreenService>;
    exceptionsServiceSpy.addToBatch.and.returnValue(
      of({
        code: 123,
        status: 'test',
        response: {
          eventType: 'test',
          reason: '456',
          resolution: 'test',
          currentAddTrackno: '123',
          currentShipperNumber: '',
        } as AddToBatchResponseBody,
      }),
    );
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<typeof component>);
    component.currentUser = MOCK_USER;
    component.form = new FormGroup({
      eventType: new FormControl(''),
      reason: new FormControl(''),
      type: new FormControl(''),
      select: new FormControl(''),
      remarks: new FormControl(''),
      currentTrackingNumber: new FormControl(''),
      trackingNumbers: new FormControl(''),
      trackingNumbersSummary: new FormControl(''),
      originalCustomer: new FormControl(''),
      newCustomer: new FormControl(''),
      showFutureDate: new FormControl(''),
      showAddressCorrScreen: new FormControl(''),
      showRTSAddInfoScreen: new FormControl(''),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should trim current tracking number input value', () => {
      component.form
        .get('currentTrackingNumber')
        ?.setValue(' 1z5947yy7731382371 ');

      expect(component.form.get('currentTrackingNumber')?.value).toBe(
        '1z5947yy7731382371',
      );
    });
  });

  describe('addTrackingNum', () => {
    it('should not add to batch, or getFormValues if tracking number is more than 19 characters', () => {
      const event = {
        value: '12345678901234567890',
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        chipInput: { clear: () => {} },
      } as MatChipInputEvent;
      const formValueSpy = spyOn(component, 'getFormValues');
      const batchSpy = spyOn(component, 'addToBatch');
      component.addTrackingNum(event);
      expect(batchSpy).toHaveBeenCalledTimes(0);
      expect(formValueSpy).toHaveBeenCalledTimes(0);
    });

    it('should not add to batch, but get Form Values if no current user', () => {
      const event = {
        value: '123456789012345678',
        // eslint-disable-next-line @typescript-eslint/no-empty-function
        chipInput: { clear: () => {} },
      } as MatChipInputEvent;
      const formValueSpy = spyOn(component, 'getFormValues');
      const batchSpy = spyOn(component, 'addToBatch');
      component.currentUser = undefined;
      component.addTrackingNum(event);
      expect(batchSpy).toHaveBeenCalledTimes(0);
      expect(formValueSpy).toHaveBeenCalled();
    });
  });

  describe('removeTrackingNum', () => {
    it('should remove current number, tracking number summary, and trackingNumbers', () => {
      component.form.setValue({
        eventType: 'N3 - DAMAGE',
        reason: 'AJ - FALLOUT/MERCHANDISE MISSING',
        type: 1,
        select: '25 - MERCHANDISE MISSING, BALANCE DELIVERED',
        remarks: null,
        currentTrackingNumber: '1Z5947YY7731382371',
        originalCustomer: {},
        newCustomer: {},
        trackingNumbers: [
          {
            trackingNumber: '1Z4990YY0126072634',
            shipperId: '4990YY',
            errors: {
              existsError: false,
              invalidError: false,
              missingShipperId: false,
            },
            additionalInfo: {
              rtsTrackingNumber: '',
              selectedServiceLevel: '',
              isPtnNumber: false,
              isRTSNumber: false,
            },
          },
          {
            trackingNumber: '1Z5947YY7731382371',
            shipperId: '5947YY',
            errors: {
              existsError: false,
              invalidError: false,
              missingShipperId: false,
            },
            additionalInfo: {
              rtsTrackingNumber: '',
              selectedServiceLevel: '',
              isPtnNumber: false,
              isRTSNumber: false,
            },
          },
        ],
        trackingNumbersSummary: [
          {
            originalTrackno: '1Z4990YY0126072634',
            originalShipper: '4990YY',
            originalTracknoIs1Z: true,
            rtsTracknoIs1Z: false,
          },
          {
            originalTrackno: '1Z5947YY7731382371',
            originalShipper: '5947YY',
            originalTracknoIs1Z: true,
            rtsTracknoIs1Z: false,
          },
        ],
        showFutureDate: false,
        showAddressCorrScreen: false,
        showRTSAddInfoScreen: false,
      });
      component.removeTrackingNum(0);
    });
  });

  describe('addShipperId', () => {
    it('should open shipper id modal', () => {
      const trackingNum: FormTrackingNumber = {
        trackingNumber: '',
        shipperId: '',
        errors: {},
        additionalInfo: {},
      };
      component.addShipperId(trackingNum);
      expect(dialogSpy.open).toHaveBeenCalledWith(EnterShipperComponent, {
        width: '32.375rem',
        data: { trackingNumberItem: trackingNum },
        disableClose: true,
      });
    });
  });

  describe('callAddToBatchApi', () => {
    it('should call to the add batch api', () => {
      const formTrackingNumber: FormTrackingNumber = {
        trackingNumber: '123',
        shipperId: '456',
        errors: {},
        additionalInfo: {},
      };

      const batch: AddToBatchRequestBody = {
        eventType: 'test event type',
        reason: 'test reason',
        status: 'test status',
        resolution: 'test resolution',
        shipperNumber: 'test shipper number',
        trackingNumber: 'test tracking number',
        remarks: 'test remarks',
        currentAddTrackno: 'test add tracking number',
        currentShipperNumber: 'test current',
      } as AddToBatchRequestBody;
      component['callAddToBatchApi'](formTrackingNumber, 'NHLEE', batch);
      expect(exceptionsServiceSpy.addToBatch).toHaveBeenCalled();
    });
  });

  describe('addToBatch', () => {
    it('should add to batch', () => {
      component.addToBatch('123', '123', null);
      expect(component.trackingNumbers).toBeDefined();
    });

    it('should add to batch with shipperNumber', () => {
      component.trackingNumbers?.setValue([]);
      const addToBatchRequestBody: AddToBatchRequestBody = {
        eventType: 'test',
        reason: 'test',
        status: 'test status',
        resolution: 'test resolution',
        shipperNumber: '123456',
        recentTracknos: [
          {
            originalShipper: '123',
            originalTrackno: '123',
            originalTracknoIs1Z: true,
          },
        ],
      } as AddToBatchRequestBody;
      component.addToBatch('123', '123', addToBatchRequestBody);
      expect(component.trackingNumbers).toBeDefined();
    });
  });
});
