import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { LoadTransfer } from '@models/customer/load-transfer.model';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import {
  CONST,
  EQUIPMENT_TYPE_OPTIONS,
  SERVICE_LEVEL_OPTIONS,
  SORT_OPTIONS,
} from './transfer-uld.constants';

@Component({
  selector: 'app-transfer-uld',
  imports: [
    FormSelectComponent,
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
  templateUrl: './transfer-uld.component.html',
  styleUrl: './transfer-uld.component.scss',
})
export class TransferUldComponent implements OnInit {
  private readonly _data = inject<LoadTransfer>(MAT_DIALOG_DATA);
  private readonly _dialogRef = inject(MatDialogRef<TransferUldComponent>);
  private readonly _fb = inject(FormBuilder);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = CONST;
  readonly SPECIAL_CHARS = SpecialCharacters.ALPHABET_NUMBER_NO_SPACE;
  equipmentTypeOptions = EQUIPMENT_TYPE_OPTIONS;
  serviceLevelOptions = SERVICE_LEVEL_OPTIONS;
  sortOptions = SORT_OPTIONS;

  transferUldForm!: FormGroup;

  ngOnInit(): void {
    this.initForm();
    this.formChanges();
  }

  formChanges(): void {
    const destCountryControl = this.transferUldForm.get('destCountry');
    destCountryControl?.valueChanges.subscribe((value) => {
      if (value !== value.toUpperCase()) {
        destCountryControl?.setValue(value.toUpperCase(), { emitEvent: false });
      }
    });
  }

  initForm(): void {
    this.transferUldForm = this._fb.group({
      sortDate: [this._data.sortDate, [Validators.required]],
      loadName: [this._data.loadKey, Validators.compose([Validators.required])],
      equipmentNumber: [this._data.equipmentNumber, [Validators.required]],
      originSort: [this._data.originSort, [Validators.required]],
      equipmentNumberSecond: [
        this._data.equipmentNumberSecond,
        [Validators.required],
      ],
      equipmentType: [this._data.equipmentType, [Validators.required]],
      destCountry: [this._data.destCountry, [Validators.required]],
      destSlic: [this._data.destSlic, [Validators.required]],
      destSort: [this._data.destSort, [Validators.required]],
      serviceLevel: [this._data.serviceLevel, [Validators.required]],
    });
  }

  onClose(): void {
    this._dialogRef.close();
  }

  submit(): void {
    this._dialogRef.close(this.transferUldForm.value);
  }
}
