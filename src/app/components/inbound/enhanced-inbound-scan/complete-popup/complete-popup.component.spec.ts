import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { POPUP_OPTIONS } from '@models/inbound/enhanced-inbound-scan';
import { CompletePopupComponent } from './complete-popup.component';

describe('CompletePopupComponent', () => {
  let component: CompletePopupComponent;
  let fixture: ComponentFixture<CompletePopupComponent>;
  let dialogRefSpy: MockedObject<MatDialogRef<CompletePopupComponent>>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [CompletePopupComponent],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CompletePopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as MockedObject<
      MatDialogRef<CompletePopupComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onClose', () => {
    it('should close the dialog when attempted', () => {
      component.onClose();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('submit', () => {
    it('should submit the date when form is submitted', () => {
      component.submit(POPUP_OPTIONS.CONFIRM);
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });
});
