import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { POPUP_OPTIONS } from '@models/inbound/enhanced-inbound-scan';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CONST } from './complete-popup.constants';

@Component({
  selector: 'app-complete-popup',
  imports: [ModalFrameComponent, ReactiveFormsModule],
  templateUrl: './complete-popup.component.html',
  styleUrl: './complete-popup.component.scss',
})
export class CompletePopupComponent {
  private readonly _dialogRef = inject(MatDialogRef<CompletePopupComponent>);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST,
  };
  readonly OPTIONS = POPUP_OPTIONS;

  onClose(): void {
    this._dialogRef.close();
  }

  submit(buttonType: POPUP_OPTIONS): void {
    this._dialogRef.close({ buttonType });
  }
}
