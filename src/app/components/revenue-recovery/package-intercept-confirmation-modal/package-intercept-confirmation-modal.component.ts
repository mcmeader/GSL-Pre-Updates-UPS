import { Component, inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import {
  CONST,
  ModalDataType,
} from './package-intercept-confirmation-modal.constants';

@Component({
  selector: 'app-package-intercept-confirmation-modal',
  imports: [ModalFrameComponent],
  templateUrl: './package-intercept-confirmation-modal.component.html',
  styleUrl: './package-intercept-confirmation-modal.component.scss',
})
export class PackageInterceptConfirmationModalComponent implements OnInit {
  readonly data = inject<ModalDataType>(MAT_DIALOG_DATA);
  private readonly _dialogRef = inject(
    MatDialogRef<PackageInterceptConfirmationModalComponent>,
  );

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST,
  };

  isLocalIntercept = false;

  ngOnInit(): void {
    this.isLocalIntercept = !!this.data?.isLocalIntercept;
  }

  close(): void {
    this._dialogRef.close('no');
  }

  submit(): void {
    this._dialogRef.close('yes');
  }
}
