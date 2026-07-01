import type { MockedObject } from 'vitest';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { WarningModalComponent } from './warning-modal.component';
import { BUTTON_CLICK } from './warning-modal.constants';

describe('WarningModalComponent', () => {
  let component: WarningModalComponent;
  let fixture: ComponentFixture<WarningModalComponent>;
  let mockDialog: MockedObject<MatDialogRef<WarningModalComponent>>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [WarningModalComponent],
      providers: [
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        { provide: MAT_DIALOG_DATA, useValue: {} },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WarningModalComponent);
    component = fixture.componentInstance;
    mockDialog = TestBed.inject(MatDialogRef) as MockedObject<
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
