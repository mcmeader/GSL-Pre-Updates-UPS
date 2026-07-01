import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { FormInputFieldComponent } from 'src/app/components/shared/form/components/form-input-field/form-input-field.component';
import { ModalFrameComponent } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { EnhancedInboundScan } from '../enhanced-inbound-scan.constants';
import { CONST } from './cross-reference-scan-popup.constants';

@Component({
  selector: 'app-cross-reference-scan-popup',
  imports: [
    ModalFrameComponent,
    ReactiveFormsModule,
    IonRow,
    IonCol,
    FormInputFieldComponent,
  ],
  templateUrl: './cross-reference-scan-popup.component.html',
  styleUrl: './cross-reference-scan-popup.component.scss',
})
export class CrossReferenceScanPopupComponent implements OnInit {
  private readonly _data = inject<EnhancedInboundScan>(MAT_DIALOG_DATA);
  private readonly _fb = inject(FormBuilder);

  private readonly _dialogRef = inject(
    MatDialogRef<CrossReferenceScanPopupComponent>,
  );

  readonly CONST = {
    ...CONST,
  };
  readonly BUTTON_TYPES = BUTTON_TYPES;

  crossReferenceForm!: FormGroup;
  isInvalid = false;
  isSame = false;

  /**
   * OnInit Lifecycle hook
   *
   * @memberof CrossReferenceComponent
   */
  ngOnInit(): void {
    this.initForm();
  }

  /**
   * init form with form controls
   *
   * @memberof CrossReferenceComponent
   */
  initForm() {
    this.crossReferenceForm = this._fb.group({
      old: [this._data.trackingNumber, Validators.required],
      new: ['', Validators.required],
    });
  }

  close() {
    this._dialogRef.close();
  }

  submit() {
    this._dialogRef.close({
      newTrackingNumber: this.crossReferenceForm.value.new,
    });
  }
  /**
   * reset validation flag when form value is changed
   *
   * @memberof CrossReferenceComponent
   */
  resetValidationFlag() {
    this.isInvalid = false;
    this.isSame = false;
  }
}
