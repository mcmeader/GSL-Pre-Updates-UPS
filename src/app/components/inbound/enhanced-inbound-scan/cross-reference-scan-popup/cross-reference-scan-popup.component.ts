import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import type { EnhancedInboundScan } from '../enhanced-inbound-scan.constants';
import { CONST } from './cross-reference-scan-popup.constants';

@Component({
  selector: 'app-cross-reference-scan-popup',
  imports: [
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './cross-reference-scan-popup.component.html',
  styleUrl: './cross-reference-scan-popup.component.scss',
})
export class CrossReferenceScanPopupComponent implements OnInit {
  private readonly _data = inject<EnhancedInboundScan>(MAT_DIALOG_DATA);
  private readonly _dialogRef = inject(
    MatDialogRef<CrossReferenceScanPopupComponent>,
  );
  private readonly _fb = inject(FormBuilder);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST,
  };

  crossReferenceForm!: FormGroup;
  isInvalid = false;
  isSame = false;

  ngOnInit(): void {
    this.initForm();
  }

  close(): void {
    this._dialogRef.close();
  }

  initForm(): void {
    this.crossReferenceForm = this._fb.group({
      old: [this._data.trackingNumber, Validators.required],
      new: ['', Validators.required],
    });
  }

  resetValidationFlag(): void {
    this.isInvalid = false;
    this.isSame = false;
  }

  submit(): void {
    this._dialogRef.close({
      newTrackingNumber: this.crossReferenceForm.value.new,
    });
  }
}
