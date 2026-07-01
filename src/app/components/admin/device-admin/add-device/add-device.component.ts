import {
  CUSTOM_ELEMENTS_SCHEMA,
  Component,
  OnInit,
  inject,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { AddDeviceAdmin, DeviceAdmin } from '@models/admin/device-admin.model';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { DropdownPosition } from '@shared/form/form-select/form-select.constants';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { VALIDATION_MESSAGE } from '@shared/shared-constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { CONSTS, DEVICE_IDS, ENABLED_OPTIONS } from './add-device.constants';

@Component({
  selector: 'app-add-device',
  templateUrl: './add-device.component.html',
  styleUrls: ['./add-device.component.scss'],
  imports: [
    ModalFrameComponent,
    MatTableModule,
    MatSortModule,
    ReactiveFormsModule,
    IonButton,
    IonCol,
    IonRow,
    FormSelectComponent,
    FormTextFieldComponent,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AddDeviceComponent implements OnInit {
  deviceForm!: FormGroup;
  initialForm!: FormGroup;

  inputData = inject<AddDeviceAdmin>(MAT_DIALOG_DATA);
  commonUtils = inject(CommonUtils);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private dialogRef = inject(MatDialogRef<AddDeviceComponent>);
  private fb = inject(FormBuilder);

  readonly CONSTS = { ...CONSTS, ...VALIDATION_MESSAGE };
  readonly REGEX = SpecialCharacters;
  readonly DropdownPosition = DropdownPosition;
  readonly IDS = DEVICE_IDS;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly STATUS_OPTIONS = ENABLED_OPTIONS;

  ngOnInit() {
    this.initiateForm(this.inputData?.editData);
  }

  initiateForm(returnData?: DeviceAdmin): void {
    this.deviceForm = this.getInitialForm(returnData);
    this.initialForm = this.getInitialForm(returnData);
  }

  onSubmit() {
    this.dialogRef.close({
      data: this.deviceForm.getRawValue(),
      isEdit: this.inputData.editMode,
      callApi: true,
    });
  }

  clearText() {
    this.deviceForm = this.getInitialForm(
      this.initialForm.getRawValue() as DeviceAdmin,
    );
    this.deviceForm.updateValueAndValidity();
  }

  clickExit() {
    this.commonPopupUtils.openExitModal(this.deviceForm.dirty);
  }

  trim(id: string) {
    const control = this.deviceForm.get(id);
    control?.setValue(control.value.trim());
  }

  private getInitialForm(returnData?: DeviceAdmin) {
    return this.fb.group({
      [DEVICE_IDS.EMPLOYEE_ID]: [returnData?.employeeId?.toUpperCase() ?? ''],
      [DEVICE_IDS.EMAIL]: [
        returnData?.email?.toUpperCase() ?? '',
        [Validators.required],
      ],
      [DEVICE_IDS.LAST_NAME]: [
        returnData?.lastName?.toUpperCase() ?? '',
        [Validators.required],
      ],
      [DEVICE_IDS.FIRST_NAME]: [
        returnData?.firstName?.toUpperCase() ?? '',
        [Validators.required],
      ],
      [DEVICE_IDS.LOCATION]: [this.inputData.currLocation],
      [DEVICE_IDS.ENABLED]: [
        returnData?.enabled ?? true,
        [Validators.required],
      ],
      //Non-editable
      [DEVICE_IDS.ID]: [returnData?.id],
      [DEVICE_IDS.LAST_LOGGED_IN]: [returnData?.lastLoggedIn],
      [DEVICE_IDS.INSERT_TIME]: [returnData?.insertTime],
      [DEVICE_IDS.ADDED_BY]: [returnData?.addedBy?.toUpperCase()],
    });
  }
}
