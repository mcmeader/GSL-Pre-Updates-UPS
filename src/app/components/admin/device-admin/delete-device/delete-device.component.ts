import { Component, CUSTOM_ELEMENTS_SCHEMA, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { IonRow } from '@ionic/angular/standalone';
import { DeleteDeviceAdmin } from '@models/admin/device-admin.model';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CONSTS } from './delete-device.constants';

@Component({
  selector: 'app-delete-device',
  templateUrl: './delete-device.component.html',
  styleUrls: ['./delete-device.component.scss'],
  imports: [MatTableModule, MatSortModule, IonRow, ModalFrameComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DeleteDeviceComponent {
  public data = inject<DeleteDeviceAdmin>(MAT_DIALOG_DATA);
  private dialogRef = inject(MatDialogRef<DeleteDeviceComponent>);

  readonly CONSTS = CONSTS;
  readonly BUTTON_CLICK = BUTTON_CLICK;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  onClose(button: BUTTON_CLICK): void {
    if (button === BUTTON_CLICK.ACCEPT) {
      this.dialogRef.close(this.data?.id);
    } else {
      this.dialogRef.close();
    }
  }
}
