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
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { NewSecurityScreeningModalComponent } from './new-security-screening-modal.component';
import { CONST } from './new-security-screening-modal.constant';

describe('NewSecurityScreeningModalComponent', () => {
  let component: NewSecurityScreeningModalComponent;
  let fixture: ComponentFixture<NewSecurityScreeningModalComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let dialogRefSpy: jasmine.SpyObj<
    MatDialogRef<NewSecurityScreeningModalComponent>
  >;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NewSecurityScreeningModalComponent],
      imports: [],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(NewSecurityScreeningModalComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<NewSecurityScreeningModalComponent>
    >;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('showWarningDialog', () => {
    it('should open close modal warning modal with correct data', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.showWarningDialog();
      expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: {
          header: CONST.CLOSE_MODAL,
          body: CONST.BODY,
          confirmButtonText: CONST.CONFIRM_BUTTON,
          rejectButtonText: CONST.REJECT_BUTTON,
        },
      });
    });
    it('should open cancel modal warning modal with correct data', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'reject' }),
      } as MatDialogRef<typeof component>);
      const spyReOpenNewSecurityScreenModal = spyOn(
        component,
        'reOpenNewSecurityScreenModal',
      );
      component.showWarningDialog(true);
      expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: {
          header: CONST.CANCEL_MODAL,
          body: CONST.BODY,
          confirmButtonText: CONST.CONFIRM_BUTTON,
          rejectButtonText: CONST.REJECT_BUTTON,
        },
      });
      expect(spyReOpenNewSecurityScreenModal).toHaveBeenCalled();
    });
  });
  describe('clearFormValue', () => {
    it('should clear form value when screen type is changed', () => {
      const spyOnGetFormControl = spyOn(component, 'getFormControl');
      component.clearFormValue();
      expect(spyOnGetFormControl).toHaveBeenCalled();
    });
  });
  describe('reOpenNewSecurityScreenModal', () => {
    it('should re-Open NewSecurityScreen modal with correct data', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ newSecuirtyScreen: {} }),
      } as MatDialogRef<typeof component>);
      component.reOpenNewSecurityScreenModal();
      expect(dialogSpy.open).toHaveBeenCalledWith(
        NewSecurityScreeningModalComponent,
        {
          width: '34.25rem',
          disableClose: true,
          autoFocus: false,
          data: component.newSecurityScreeninForm.value,
        },
      );
    });
  });
  describe('formValueChanges', () => {
    it('should check form value changes when screen type is SEC SCR 1 and enable secondaryScreening ', () => {
      const secondaryScreeningControl =
        component.getFormControl('secondaryScreening');
      component.newSecurityScreeninForm
        ?.get('screeningType')
        ?.patchValue('SEC SCR 1');
      component.formValueChanges();
      expect(secondaryScreeningControl?.enabled).toBeTrue();
    });
    it('should check form value changes when screen type is SEC SCR 2 and disable secondaryScreening ', () => {
      const secondaryScreeningControl =
        component.getFormControl('secondaryScreening');
      component.newSecurityScreeninForm
        ?.get('screeningType')
        ?.patchValue('SEC SCR 2');
      component.formValueChanges();
      expect(secondaryScreeningControl?.disabled).toBeTrue();
    });
    it('should check form value changes when screen type is COMM VERIF and clear screeningMethod ', () => {
      const screeningMethodControl =
        component.getFormControl('screeningMethod');
      component.newSecurityScreeninForm
        ?.get('screeningType')
        ?.patchValue('COMM VERIF');
      component.formValueChanges();
      expect(screeningMethodControl?.value).toBeNull();
    });
    it('should check form value changes when secondaryScreening is checked and enable secondaryScreeningMethod ', () => {
      const secondaryScreeningMethodControl = component.getFormControl(
        'secondaryScreeningMethod',
      );
      component.newSecurityScreeninForm
        ?.get('secondaryScreening')
        ?.patchValue(true);
      component.formValueChanges();
      expect(secondaryScreeningMethodControl?.enabled).toBeTrue();
    });
    it('should check form value changes when secondaryScreening is checked and disabled secondaryScreeningMethod ', () => {
      const secondaryScreeningMethodControl = component.getFormControl(
        'secondaryScreeningMethod',
      );
      component.newSecurityScreeninForm
        ?.get('secondaryScreening')
        ?.patchValue(false);
      component.formValueChanges();
      expect(secondaryScreeningMethodControl?.disabled).toBeTrue();
    });
  });
  describe('submitForm', () => {
    it('should submit form value and close modal', () => {
      component.submitForm();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });
});
