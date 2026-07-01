import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { WarningModalComponent } from './warning-modal.component';
import { BUTTON_CLICK } from './warning-modal.constants';

describe('WarningModalComponent', () => {
  let component: WarningModalComponent;
  let fixture: ComponentFixture<WarningModalComponent>;
  let mockDialog: jasmine.SpyObj<MatDialogRef<WarningModalComponent>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WarningModalComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(WarningModalComponent);
    component = fixture.componentInstance;
    mockDialog = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<typeof component>
    >;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onClose', () => {
    it('should close the dialog when clicking the accept button', () => {
      component.onClose(BUTTON_CLICK.ACCEPT);
      expect(mockDialog.close).toHaveBeenCalledWith({
        button: BUTTON_CLICK.ACCEPT,
      });
    });

    it('should close the dialog when clicking the reject button', () => {
      component.onClose(BUTTON_CLICK.REJECT);
      expect(mockDialog.close).toHaveBeenCalledWith({
        button: BUTTON_CLICK.REJECT,
      });
    });
  });
});
