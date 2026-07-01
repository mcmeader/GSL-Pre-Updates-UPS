import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { OutboundGLEService } from 'src/app/core/services/position-operations/outbound-gle/outbound-gle.service';
import { FORM_STEP } from '../outbound-scan-gle.constant';
import { AddEditUldModalComponent } from './add-edit-uld-modal.component';
import { MOCK_OPEN_NEW_ULO_RESPONSE } from './add-edit-uld-modal.constants';
import { ActiveCarryOverLoads } from 'src/app/core/models/position-operations/carry-over-loads.model';

describe('AddEditUldModalComponent', () => {
  let component: AddEditUldModalComponent;
  let fixture: ComponentFixture<AddEditUldModalComponent>;
  let outboundLoadsServiceSpy: jasmine.SpyObj<OutboundGLEService>;

  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AddEditUldModalComponent],
      imports: [],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: OutboundGLEService,
          useValue: jasmine.createSpyObj(OutboundGLEService, [
            'getGleLoads',
            'openNewUlo',
          ]),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(AddEditUldModalComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);

    outboundLoadsServiceSpy = TestBed.inject(
      OutboundGLEService,
    ) as jasmine.SpyObj<OutboundGLEService>;

    outboundLoadsServiceSpy.getGleLoads.and.returnValue(of());

    outboundLoadsServiceSpy.openNewUlo.and.returnValue(
      of(MOCK_OPEN_NEW_ULO_RESPONSE),
    );

    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onClose', () => {
    it('should call onClose method and reopen popup if reject button click', () => {
      const spyOnDialogRef = spyOn(component.dialogRef, 'close');
      const spyOnReOpenULDPopup = spyOn(component, 'reOpenULDPopup');
      component.onClose('reject');
      expect(spyOnDialogRef).toHaveBeenCalledWith(component.uldForm.value);
      expect(spyOnReOpenULDPopup).toHaveBeenCalled();
    });
  });
  describe('reOpenULDPopup', () => {
    it('should open Uld modal with correct options', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            newUld: {
              sortDate: new Date(),
              equipmentNumber: 'test1',
              equipmentType: 'Container - C',
            },
          }),
      } as MatDialogRef<typeof component>);
      component.reOpenULDPopup();
      expect(dialogSpy.open).toHaveBeenCalledWith(AddEditUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: {
          formData: component.uldForm.value,
          currentStep: component.currentStep,
        },
      });
    });
  });
  describe('submit', () => {
    xit('should execute submit method when button is click', () => {
      component.uldForm.get('equipmentType')?.setValue('Daylight - D');
      component.uldForm.get('load')?.setValue('Test');
      component.gleLoads = [];
      fixture.detectChanges();
      const spyOnDialogRef = spyOn(component.dialogRef, 'close');
      component.submit();
      expect(spyOnDialogRef).toHaveBeenCalledWith({
        newUld: component.uldForm.value,
      });
    });
  });

  describe('setModalData', () => {
    it('should set modal data for SECOND step', () => {
      component.data = {
        formData: component.uldForm.value,
        currentStep: FORM_STEP.SECOND,
        index: 0,
        isEditMode: true,
        tableData: [],
        selectedLoad: {} as unknown as ActiveCarryOverLoads,
        isLoadKeyUpdate: false,
      };
      const spyOnFormSecondStep = spyOn(component, 'formSecondStep');
      component.setModalData();
      expect(spyOnFormSecondStep).toHaveBeenCalled();
    });
    it('should set modal data for THIRD step', () => {
      component.data = {
        formData: component.uldForm.value,
        currentStep: FORM_STEP.THIRD,
        index: 0,
        isEditMode: true,
        tableData: [],
        selectedLoad: {} as unknown as ActiveCarryOverLoads,
      };
      const spyOnFormThirdStep = spyOn(component, 'formThirdStep');
      component.setModalData();
      expect(spyOnFormThirdStep).toHaveBeenCalled();
    });
  });
  describe('backToFirstStep', () => {
    it('should back to first step and check currentStep and flag', () => {
      component.backToFirstStep();
      expect(component.currentStep).toBe(FORM_STEP.FIRST);
      expect(component.isFirstStepControlDisabled).toBeFalse();
    });
  });
  describe('formSecondStep', () => {
    it('should move to second step and check currentStep and flag', () => {
      component.uldForm.get('sort')?.setValue('123');
      component.uldForm.get('positionBelt')?.setValue('123');
      component.uldForm.get('positionBay')?.setValue('123');
      component.uldForm.get('sortDate')?.setValue('123');

      fixture.detectChanges();
      component.formSecondStep();
      expect(component.currentStep).toBe(FORM_STEP.SECOND);
      expect(component.isFirstStepControlDisabled).toBeTrue();
    });
  });
  describe('formThirdStep', () => {
    it('should move to third step and check currentStep and flag', () => {
      component.formThirdStep();
      expect(component.currentStep).toBe(FORM_STEP.THIRD);
      expect(component.isSecondStepControlDisabled).toBeTrue();
    });
  });
  describe('backToSecondStep', () => {
    it('should back to first step and check currentStep and flag', () => {
      component.backToSecondStep();
      expect(component.currentStep).toBe(FORM_STEP.SECOND);
      expect(component.isSecondStepControlDisabled).toBeFalse();
    });
  });
});
