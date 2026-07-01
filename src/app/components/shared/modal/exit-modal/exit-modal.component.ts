import { ComponentType } from '@angular/cdk/portal';
import { Component, Inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogConfig,
  MatDialogRef,
} from '@angular/material/dialog';
import { BUTTON_CLICK, CONSTS } from './exit-modal.constants';

@Component({
  selector: 'app-exit-modal',
  templateUrl: './exit-modal.component.html',
  styleUrls: ['./exit-modal.component.scss'],
  standalone: false,
})
export class ExitModalComponent {
  readonly CONSTS = CONSTS;
  readonly buttonClick = BUTTON_CLICK;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public input: {
      modal: ComponentType<unknown>;
      data: MatDialogConfig<unknown>;
      ignoreExit: boolean;
      minWidth: string;
    },
    private dialogRef: MatDialogRef<ExitModalComponent>,
    private dialog: MatDialog,
  ) {}

  onClose(button: BUTTON_CLICK): void {
    this.dialogRef.close(button);
    if (button === BUTTON_CLICK.REJECT && !this.input.ignoreExit) {
      this.dialog.open(this.input.modal, {
        minWidth: this.input.minWidth || '25rem',
        disableClose: true,
        autoFocus: false,
        data: this.input.data,
      });
    }
  }
}
