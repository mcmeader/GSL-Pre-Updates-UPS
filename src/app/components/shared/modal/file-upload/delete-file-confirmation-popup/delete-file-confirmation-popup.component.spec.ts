import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { DeleteFileConfirmationPopupComponent } from './delete-file-confirmation-popup.component';

describe('DeleteFileConfirmationPopupComponent', () => {
  let component: DeleteFileConfirmationPopupComponent;
  let fixture: ComponentFixture<DeleteFileConfirmationPopupComponent>;
  // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<DeleteFileConfirmationPopupComponent>,
    ['close'],
  );
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeleteFileConfirmationPopupComponent],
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
