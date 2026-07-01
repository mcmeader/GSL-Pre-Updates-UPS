import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { IonRow, IonCol } from '@ionic/angular/standalone';
import { FormInputFieldComponent } from 'src/app/components/shared/form/components/form-input-field/form-input-field.component';
import { FormSelectComponent } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { ModalFrameComponent } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { CONST, SORT_OPTIONS } from './edit-edi.constants';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { ReprocessEDI } from 'src/app/core/models/customer/edi.model';

@Component({
  selector: 'app-edit-edi',
  imports: [
    ModalFrameComponent,
    ReactiveFormsModule,
    IonRow,
    IonCol,
    FormInputFieldComponent,
    FormSelectComponent,
  ],
  templateUrl: './edit-edi.component.html',
  styleUrl: './edit-edi.component.scss',
})
export class EditEdiComponent implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _data = inject<ReprocessEDI>(MAT_DIALOG_DATA);
  private readonly _dialogRef = inject(MatDialogRef<EditEdiComponent>);
  EDIForm!: FormGroup;
  readonly sortOption = SORT_OPTIONS;

  readonly CONST = {
    ...CONST,
  };
  readonly BUTTON_TYPES = BUTTON_TYPES;

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * Used to define form
   *
   * @memberof TransferUldModalComponent
   */
  initForm() {
    this.EDIForm = this._fb.group({
      equipmentNumber: [
        this._data.equipmentNumber,
        Validators.compose([Validators.required]),
      ],
      originSort: [
        this._data.originSort,
        Validators.compose([Validators.required]),
      ],
      destinationMnemonic: [
        this._data.destinationMnemonic,
        Validators.compose([Validators.required]),
      ],
      destinationSort: [
        this._data.destinationSort,
        Validators.compose([Validators.required]),
      ],
    });
  }

  onClose() {
    this._dialogRef.close();
  }

  submit() {
    this._dialogRef.close(this.EDIForm.value);
  }
}
