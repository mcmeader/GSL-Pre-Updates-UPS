import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonButton, IonRow } from '@ionic/angular/standalone';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { CONST } from '../end-outbound-scan-gle.constant';
import type { EndScanSuccessfulModalData } from './end-scan-successful-modal.model';

@Component({
  selector: 'app-end-scan-successful-modal',
  templateUrl: './end-scan-successful-modal.component.html',
  styleUrls: ['./end-scan-successful-modal.component.scss'],
  imports: [ModalFrameComponent, IonRow, IonButton],
})
export class EndScanSuccessfulModalComponent {
  readonly data = inject<EndScanSuccessfulModalData>(MAT_DIALOG_DATA);
  readonly dialogRef =
    inject<MatDialogRef<EndScanSuccessfulModalComponent>>(MatDialogRef);

  readonly CONST = {
    ...CONST.END_SCAN_SUCCESS_MODAL,
  };

  message = this.data.message || CONST.END_SCAN_SUCCESS_MODAL.MESSAGE;

  ok(): void {
    this.dialogRef.close();
  }
}
