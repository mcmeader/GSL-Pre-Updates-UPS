import { Component, inject } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { ModalFrameComponent } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { POPUP_OPTIONS } from 'src/app/core/models/inbound/enhanced-inbound-scan';
import { CONST } from './flex-test-popup.constants';

@Component({
  selector: 'app-flex-test-popup',
  imports: [ModalFrameComponent, ReactiveFormsModule, IonButton, IonIcon],
  templateUrl: './flex-test-popup.component.html',
  styleUrl: './flex-test-popup.component.scss',
})
export class FlexTestPopupComponent {
  private readonly _dialogRef = inject(MatDialogRef<FlexTestPopupComponent>);

  readonly CONST = {
    ...CONST,
  };
  readonly IMAGE_SRC = IMAGE_SRC;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly OPTIONS = POPUP_OPTIONS;

  close() {
    this._dialogRef.close();
  }

  submit(buttonType: POPUP_OPTIONS) {
    this._dialogRef.close({ buttonType });
  }
}
