import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DeleteFileConfirmationPopupComponent } from './delete-file-confirmation-popup.component';

describe('DeleteFileConfirmationPopupComponent', () => {
  let component: DeleteFileConfirmationPopupComponent;
  let fixture: ComponentFixture<DeleteFileConfirmationPopupComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<DeleteFileConfirmationPopupComponent>,
    ['close'],
  );
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeleteFileConfirmationPopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            file: new File([], 'test.csv'),
          },
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeleteFileConfirmationPopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onClose', () => {
    it('should close dialog ', () => {
      component.onClose('YES');
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
