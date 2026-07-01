import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrossReferenceScanPopupComponent } from './cross-reference-scan-popup.component';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

describe('CrossReferenceScanPopupComponent', () => {
  let component: CrossReferenceScanPopupComponent;
  let fixture: ComponentFixture<CrossReferenceScanPopupComponent>;
  let dialogRefSpy: jasmine.SpyObj<
    MatDialogRef<CrossReferenceScanPopupComponent>
  >;

  beforeEach(async () => {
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
    dialogRefSpy = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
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
      expect(component.isInvalid).toBeFalse();
      expect(component.isSame).toBeFalse();
    });
  });
});
