import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import {
  IonButton,
  IonCol,
  IonGrid,
  IonIcon,
  IonRow,
} from '@ionic/angular/standalone';
import {
  CONFIRM_BUTTON,
  ERROR_TEXT,
  REJECT_BUTTON,
} from '../../../shared-constants';
import { ModalFrameComponent } from '../../modal-frame/modal-frame.component';
import type { WarningModalInput } from './warning-modal.constants';
import { BUTTON_CLICK } from './warning-modal.constants';

@Component({
  selector: 'app-warning-modal',
  templateUrl: './warning-modal.component.html',
  styleUrls: ['./warning-modal.component.scss'],
  imports: [ModalFrameComponent, IonGrid, IonIcon, IonButton, IonRow, IonCol],
})
export class WarningModalComponent implements OnInit {
  readonly data = inject<WarningModalInput>(MAT_DIALOG_DATA);
  private readonly dialogRef =
    inject<MatDialogRef<WarningModalComponent>>(MatDialogRef);

  readonly buttonClick = BUTTON_CLICK;
  readonly ERROR_TEXT = ERROR_TEXT;

  confirmText!: string;
  hasRejectButton!: boolean;
  modalInput!: WarningModalInput;
  rejectText!: string;

  ngOnInit(): void {
    const data = this.data;
    this.modalInput = data;
    this.hasRejectButton = data.rejectButtonText !== '';
    this.confirmText = data.confirmButtonText
      ? data.confirmButtonText
      : CONFIRM_BUTTON;
    this.rejectText = data.rejectButtonText
      ? data.rejectButtonText
      : REJECT_BUTTON;
  }

  onClose(button: BUTTON_CLICK): void {
    this.dialogRef.close({ button });
  }
}
