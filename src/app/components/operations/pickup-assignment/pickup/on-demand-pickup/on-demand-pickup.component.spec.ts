import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { OnDemandPickupComponent } from './on-demand-pickup.component';

describe('OnDemandPickupComponent', () => {
  let component: OnDemandPickupComponent;
  let fixture: ComponentFixture<OnDemandPickupComponent>;
  let dialogRefSpy: jasmine.SpyObj<MatDialogRef<OnDemandPickupComponent>>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  const mockData = {
    data: {
      response: {
        onDemandPickup: {
          requestShipperNo: '12345',
          readyTime: '08:00',
          commitTime: '09:00',
          closingTime: '17:00',
        },
        currentPickupAddress: {
          customerName: 'John Doe',
          contactName: 'Jane Doe',
          contact: '1234567890',
          streetAddress: '123 Main St',
          prefix: '',
          streetName: 'Main',
          streetType: 'St',
          suffix: '',
          suite: '',
          floor: '',
          cityTown: 'Toronto',
          province: 'ON',
          postalCode: 'M1A1A1',
          latitude: 43.7,
          longitude: -79.4,
        },
        additionalInformation: 'Leave at front desk',
        driverReply: 'OK',
        sscDescription: 'N/A',
      },
    },
    status: 'Pending',
    IDOsuggestion: 'IDO123',
    packageType: 'Small',
    countryCode: 'CA',
    locationGroup: 'Toronto',
    locationCode: 'TOR',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [OnDemandPickupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: MAT_DIALOG_DATA, useValue: mockData },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj('MatDialogRef', ['close']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj('CommonUtils', [
            'openWarningModal',
            'openExitModal',
            'isStateProvinceOptional',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    dialogRefSpy = TestBed.inject(
      MatDialogRef<OnDemandPickupComponent>,
    ) as jasmine.SpyObj<MatDialogRef<OnDemandPickupComponent>>;
    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    fixture = TestBed.createComponent(OnDemandPickupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component and initialize forms', () => {
    expect(component).toBeTruthy();
    expect(component.schedulingForm.value.readyTime).toBe('08:00');
    expect(component.currentPickupForm.value.customerName).toBe('John Doe');
    expect(component.notesForm.value.additionalInformation).toBe(
      'Leave at front desk',
    );
  });

  it('should disable the button if forms are invalid or not dirty', () => {
    component.schedulingForm.markAsPristine();
    component.currentPickupForm.markAsPristine();
    component.notesForm.markAsPristine();

    expect(component.disableButton).toBeTrue();

    component.schedulingForm.markAsDirty();
    expect(component.disableButton).toBeFalse();
  });

  it('should call validateModal if currentPickupForm is dirty but not validated on submit', () => {
    component.currentPickupForm.markAsDirty();
    component.validationSuccessful = false;

    component.onSubmit();
    expect(commonUtilsSpy.openWarningModal).toHaveBeenCalled();
    expect(dialogRefSpy.close).not.toHaveBeenCalled();
  });

  it('should close dialog with correct request if forms are valid', () => {
    component.currentPickupForm.markAsDirty();
    component.validationSuccessful = true;
    component.schedulingForm.markAsDirty();
    component.notesForm.markAsDirty();

    component.onSubmit();

    expect(dialogRefSpy.close).toHaveBeenCalled();
    const closeArg = dialogRefSpy.close.calls.mostRecent().args[0];
    expect(closeArg.request.ondemandPickup.orderNumber).toBe('12345');
    expect(closeArg.request.ondemandPickup.status).toBe('Pending');
    expect(closeArg.shipperPrn).toBe('12345');
  });

  it('should update validationSuccessful when addressValidated is called', () => {
    component.addressValidated(true);
    expect(component.validationSuccessful).toBeTrue();

    component.addressValidated(false);
    expect(component.validationSuccessful).toBeFalse();
  });

  it('should call openExitModal on clickExit', () => {
    component.clickExit();
    expect(commonUtilsSpy.openExitModal).toHaveBeenCalledWith(false);
  });
});
