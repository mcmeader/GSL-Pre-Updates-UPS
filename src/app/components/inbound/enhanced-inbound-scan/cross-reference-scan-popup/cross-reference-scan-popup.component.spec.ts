import type { MockedObject } from 'vitest';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CrossReferenceScanPopupComponent } from './cross-reference-scan-popup.component';

describe('CrossReferenceScanPopupComponent', () => {
  let component: CrossReferenceScanPopupComponent;
  let fixture: ComponentFixture<CrossReferenceScanPopupComponent>;
  let dialogRefSpy: MockedObject<
    MatDialogRef<CrossReferenceScanPopupComponent>
  >;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [CrossReferenceScanPopupComponent],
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

    fixture = TestBed.createComponent(CrossReferenceScanPopupComponent);
    component = fixture.componentInstance;
    dialogRefSpy = TestBed.inject(MatDialogRef) as MockedObject<
      MatDialogRef<CrossReferenceScanPopupComponent>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('close', () => {
    it('should close the dialog when attempted', () => {
      component.close();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('submit', () => {
    it('should submit the date when form is submitted', () => {
      component.submit();
      expect(dialogRefSpy.close).toHaveBeenCalled();
    });
  });

  describe('resetValidationFlag', () => {
    it('should reset validation Flag', () => {
      component.resetValidationFlag();
      expect(component.isInvalid).toBe(false);
      expect(component.isSame).toBe(false);
    });
  });
});
