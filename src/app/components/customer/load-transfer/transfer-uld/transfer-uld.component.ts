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
import { FormSelectComponent } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { ModalFrameComponent } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { SpecialCharacters } from 'src/app/core/enums';
import { LoadTransfer } from 'src/app/core/models/customer/load-transfer.model';
import {
  CONST,
  EQUIPMENT_TYPE_OPTIONS,
  SERVICE_LEVEL_OPTIONS,
  SORT_OPTIONS,
} from './transfer-uld.constants';

@Component({
  selector: 'app-transfer-uld',
  imports: [
    ModalFrameComponent,
    ReactiveFormsModule,
    IonRow,
    IonCol,
    FormInputFieldComponent,
    FormSelectComponent,
  ],
  templateUrl: './transfer-uld.component.html',
  styleUrl: './transfer-uld.component.scss',
})
export class TransferUldComponent implements OnInit {
  private readonly _fb = inject(FormBuilder);
  private readonly _data = inject<LoadTransfer>(MAT_DIALOG_DATA);
  private readonly _dialogRef = inject(MatDialogRef<TransferUldComponent>);

  readonly CONST = {
    ...CONST,
  };
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly SPECIAL_CHARS = SpecialCharacters.ALPHABET_NUMBER_NO_SPACE;
  transferUldForm!: FormGroup;
  equipmentTypeOptions = EQUIPMENT_TYPE_OPTIONS;
  sortOptions = SORT_OPTIONS;
  serviceLevelOptions = SERVICE_LEVEL_OPTIONS;

  ngOnInit(): void {
    this.initForm();
    this.formChanges();
  }

  /**
   * Used to define form
   *
   * @memberof TransferUldModalComponent
   */
  initForm() {
    // const equipmentType =this._data.equipmentType
    this.transferUldForm = this._fb.group({
      sortDate: [
        this._data.sortDate,
        Validators.compose([Validators.required]),
      ],
      loadName: [this._data.loadKey, Validators.compose([Validators.required])],
      equipmentNumber: [
        this._data.equipmentNumber,
        Validators.compose([Validators.required]),
      ],
      originSort: [
        this._data.originSort,
        Validators.compose([Validators.required]),
      ],
      equipmentNumberSecond: [
        this._data.equipmentNumberSecond,
        Validators.compose([Validators.required]),
      ],
      equipmentType: [
        this._data.equipmentType,
        Validators.compose([Validators.required]),
      ],
      destCountry: [
        this._data.destCountry,
        Validators.compose([Validators.required]),
      ],
      destSlic: [
        this._data.destSlic,
        Validators.compose([Validators.required]),
      ],
      destSort: [
        this._data.destSort,
        Validators.compose([Validators.required]),
      ],
      serviceLevel: [
        this._data.serviceLevel,
        Validators.compose([Validators.required]),
      ],
    });
  }

  formChanges() {
    const destCountryControl = this.transferUldForm.get('destCountry');
    destCountryControl?.valueChanges.subscribe((value) => {
      if (value !== value.toUpperCase()) {
        destCountryControl?.setValue(value.toUpperCase(), { emitEvent: false });
      }
    });
  }

  onClose() {
    this._dialogRef.close();
  }

  submit() {
    this._dialogRef.close(this.transferUldForm.value);
  }
}
