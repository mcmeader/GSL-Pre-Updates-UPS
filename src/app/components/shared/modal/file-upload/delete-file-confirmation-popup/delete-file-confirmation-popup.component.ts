import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { IonButton, IonCard, IonIcon, IonRow } from '@ionic/angular/standalone';
import { CONFIRM_DIALOG_LABELS } from './delete-file-confirmation.constants';

@Component({
  selector: 'app-delete-file-confirmation-popup',
  templateUrl: './delete-file-confirmation-popup.component.html',
  styleUrls: ['./delete-file-confirmation-popup.component.scss'],
  imports: [IonCard, IonRow, IonIcon, IonButton],
})
export class DeleteFileConfirmationPopupComponent {
  readonly fileName = inject<string>(MAT_DIALOG_DATA);
  readonly dialog = inject<MatDialog>(MatDialog);
  readonly dialogRef = inject(
    MatDialogRef<DeleteFileConfirmationPopupComponent>,
  );

  readonly CONSTANTS = CONFIRM_DIALOG_LABELS;
}
