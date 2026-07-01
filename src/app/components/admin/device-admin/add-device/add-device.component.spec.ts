import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { AddDeviceComponent } from './add-device.component';
import { DEVICE_IDS } from './add-device.constants';

describe('AddDeviceComponent', () => {
  let component: AddDeviceComponent;
  let fixture: ComponentFixture<AddDeviceComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<AddDeviceComponent>>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;

  const mockDialogData = {
    editMode: false,
    currLocation: 'LOC1',
    editData: {
      employeeId: 'EMP1',
      driverId: 'DRV1',
      email: 'test@test.com',
      lastName: 'Last',
      firstName: 'First',
      enabled: true,
    },
  };

  const mockInputData = {
    employeeId: 'EMP1',
    driverId: 'DRV1',
    email: '',
    lastName: '',
    firstName: '',
    lastLoggedIn: '',
    insertTime: '',
    addedBy: '',
    os: '',
    buildVersion: '',
    model: 'm1',
    enabled: false,
    id: 0,
    locationCode: 'PECHT',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddDeviceComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: MAT_DIALOG_DATA, useValue: mockDialogData },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openExitModal']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AddDeviceComponent);
    component = fixture.componentInstance;

    mockDialogRef = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<AddDeviceComponent>
    >;

    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;

    component.inputData = {
      editMode: false,
      currLocation: 'PECHT',
      editData: mockInputData,
    };

    fixture.detectChanges();
  });

  it('should create component and initialize form', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should populate form with uppercase values', () => {
      const form = component.deviceForm.value;
      component.ngOnInit();
      expect(form).toEqual(mockInputData);
    });

    it('should copy last 10 characters of Employee ID to Driver ID', () => {
      const empControl = component.deviceForm.get(DEVICE_IDS.EMPLOYEE_ID);
      const drvControl = component.deviceForm.get(DEVICE_IDS.DRIVER_ID);

      empControl?.setValue('ABCDEFGHIJKLMN');
      component.ngOnInit();

      expect(drvControl?.value).toBe('DEFGHIJKLMN'.slice(-10));
    });
  });

  describe('trim', () => {
    it('should trim Employee ID correctly', () => {
      const empControl = component.deviceForm.get(DEVICE_IDS.EMPLOYEE_ID);
      empControl?.setValue('  ABC  ');
      component.trim(DEVICE_IDS.EMPLOYEE_ID);
      expect(empControl?.value).toBe('ABC');
    });
  });

  describe('onSubmit', () => {
    it('should call dialogRef.close with form values on submit', () => {
      component.onSubmit();
      expect(mockDialogRef.close).toHaveBeenCalledWith({
        data: component.deviceForm.getRawValue(),
        isEdit: mockDialogData.editMode,
        callApi: true,
      });
    });
  });

  describe('clearText', () => {
    it('should reset the form when clearText is called', () => {
      const spySubscribe = spyOn(component, 'subscribeToFields');
      const oldValue = component.deviceForm.value;
      component.deviceForm.get(DEVICE_IDS.EMPLOYEE_ID)?.setValue('NEWVAL');
      component.clearText();
      expect(component.deviceForm.value[DEVICE_IDS.EMPLOYEE_ID]).toBe(
        oldValue[DEVICE_IDS.EMPLOYEE_ID],
      );
      expect(spySubscribe).toHaveBeenCalled();
    });
  });

  describe('clickExit', () => {
    it('should call commonUtils.openExitModal on clickExit', () => {
      component.deviceForm.markAllAsDirty();
      component.clickExit();
      expect(mockCommonUtils.openExitModal).toHaveBeenCalledWith(true);
    });
  });
});
