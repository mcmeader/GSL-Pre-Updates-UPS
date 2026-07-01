import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { ReprocessEDI } from '@models/customer/edi.model';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CONST, SORT_OPTIONS } from './edit-edi.constants';

@Component({
  selector: 'app-edit-edi',
  imports: [
    FormSelectComponent,
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './edit-edi.component.html',
  styleUrl: './edit-edi.component.scss',
})
export class EditEdiComponent implements OnInit {
  private readonly _data = inject<ReprocessEDI>(MAT_DIALOG_DATA);
  private readonly _dialogRef = inject(MatDialogRef<EditEdiComponent>);
  private readonly _fb = inject(FormBuilder);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST,
  };
  readonly sortOption = SORT_OPTIONS;

  EDIForm!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.EDIForm = this._fb.group({
      equipmentNumber: [this._data.equipmentNumber, [Validators.required]],
      originSort: [this._data.originSort, [Validators.required]],
      destinationMnemonic: [
        this._data.destinationMnemonic,
        [Validators.required],
      ],
      destinationSort: [this._data.destinationSort, [Validators.required]],
    });
  }

  onClose(): void {
    this._dialogRef.close();
  }

  submit(): void {
    this._dialogRef.close(this.EDIForm.value);
  }
}
