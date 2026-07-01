import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { POPUP_OPTIONS } from '@models/inbound/enhanced-inbound-scan';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CONST } from './flex-test-popup.constants';

@Component({
  selector: 'app-flex-test-popup',
  imports: [ModalFrameComponent, ReactiveFormsModule, IonButton, IonIcon],
  templateUrl: './flex-test-popup.component.html',
  styleUrl: './flex-test-popup.component.scss',
})
export class FlexTestPopupComponent {
  private readonly _dialogRef = inject(MatDialogRef<FlexTestPopupComponent>);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST,
  };
  readonly OPTIONS = POPUP_OPTIONS;

  close(): void {
    this._dialogRef.close();
  }

  submit(buttonType: POPUP_OPTIONS): void {
    this._dialogRef.close({ buttonType });
  }
}
