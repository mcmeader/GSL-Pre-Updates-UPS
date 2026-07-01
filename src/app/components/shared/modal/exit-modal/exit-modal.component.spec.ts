import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ExitModalComponent } from './exit-modal.component';
import { BUTTON_CLICK } from './exit-modal.constants';

describe('ExitModalComponent', () => {
  let component: ExitModalComponent;
  let fixture: ComponentFixture<ExitModalComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['closeAll']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExitModalComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExitModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onClose', () => {
    it('should close modal if clicking yes or closing dialog box without re-opening modal', () => {
      component.onClose(BUTTON_CLICK.ACCEPT);
      expect(mockDialog.closeAll).toHaveBeenCalledTimes(1);
    });

    it('should close modal if clicking no and re-open modal', () => {
      component.onClose(BUTTON_CLICK.REJECT);
      expect(mockDialogRef.close).toHaveBeenCalledTimes(1);
    });
  });
});
