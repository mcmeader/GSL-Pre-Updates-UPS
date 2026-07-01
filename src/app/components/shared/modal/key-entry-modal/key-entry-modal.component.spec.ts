import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { OperationTypes } from 'src/app/core/enums/operation-types.enum';
import { BUTTON_CLICK } from '../warning-modal/warning-modal.constants';
import { KeyEntryModalComponent } from './key-entry-modal.component';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import {
  KEY_ENTRY_FORM_CONTROLS,
  KEY_ENTRY_MODAL_CONSTANTS,
} from './key-entry-modal.constants';
import { WarningModalComponent } from '../warning-modal/warning-modal.component';

describe('KeyEntryModalComponent', () => {
  let component: KeyEntryModalComponent;
  let fixture: ComponentFixture<KeyEntryModalComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [KeyEntryModalComponent],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: { data: { operationType: OperationTypes.ARRIVE } },
        },
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(KeyEntryModalComponent);
    component = fixture.componentInstance;

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<typeof component>);

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onExit', () => {
    it('should open the warning popup', () => {
      component.onExit();
      expect(matDialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        disableClose: true,
        width: '24.375rem',
        minHeight: '15.2rem',
        autoFocus: false,
        data: {
          header: KEY_ENTRY_MODAL_CONSTANTS.CANCEL_MODAL,
          body: KEY_ENTRY_MODAL_CONSTANTS.BODY,
          confirmButtonText: KEY_ENTRY_MODAL_CONSTANTS.CONFIRM_BUTTON,
          rejectButtonText: KEY_ENTRY_MODAL_CONSTANTS.REJECT_BUTTON,
        },
      });
    });
  });

  describe('resetForm', () => {
    it('should reset the form when clicked for ARRIVE', () => {
      spyOn(component.keyEntryForm, 'reset');
      component.resetForm();
      expect(component.keyEntryForm.reset).toHaveBeenCalled();
    });

    it('should reset the form when clicked for DEPART', () => {
      component.data.operationType = OperationTypes.DEPART;
      fixture.detectChanges();
      spyOn(component.keyEntryForm, 'reset');
      component.resetForm();
      expect(component.keyEntryForm.reset).toHaveBeenCalled();
    });
  });

  describe('submit', () => {
    it('should submit the form with form data', () => {
      component.keyEntryForm.patchValue({
        [KEY_ENTRY_FORM_CONTROLS.SORT_DATE]: '2024-10-18',
      });
      component.submit();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
