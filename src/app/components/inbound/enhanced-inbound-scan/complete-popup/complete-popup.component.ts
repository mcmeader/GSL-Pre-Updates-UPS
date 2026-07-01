import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ModalFrameComponent } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { POPUP_OPTIONS } from 'src/app/core/models/inbound/enhanced-inbound-scan';
import { CONST } from './complete-popup.constants';

@Component({
  selector: 'app-complete-popup',
  imports: [ModalFrameComponent, ReactiveFormsModule],
  templateUrl: './complete-popup.component.html',
  styleUrl: './complete-popup.component.scss',
})
export class CompletePopupComponent {
  private readonly _dialogRef = inject(MatDialogRef<CompletePopupComponent>);

  readonly CONST = {
    ...CONST,
  };
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly OPTIONS = POPUP_OPTIONS;

  onClose() {
    this._dialogRef.close();
  }

  submit(buttonType: POPUP_OPTIONS) {
    this._dialogRef.close({ buttonType });
  }
}
