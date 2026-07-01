import { formatDate } from '@angular/common';
import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { OperationTypes } from '@enums/operation-types.enum';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { LocationProfile } from '@models/admin/location-admin.model';
import { LocationService } from '@services/admin/location/location.service';
import { ArriveService } from '@services/operations/arrive/arrive.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { IOption } from '@shared/form/form-select/form-select.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { FormTimePickerComponent } from '@shared/form/form-time-picker/form-time-picker.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { filter, map } from 'rxjs';
import {
  KEY_ENTRY_FORM_CONTROLS,
  KEY_ENTRY_MODAL_CONSTANTS,
  LOAD_SERVICE_LEVEL_OPTIONS,
  SORT_OPTIONS,
} from './key-entry-modal.constants';
import { KeyEntryModalInput } from './key-entry-modal.model';

@Component({
  selector: 'app-key-entry-modal',
  templateUrl: './key-entry-modal.component.html',
  styleUrls: ['./key-entry-modal.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormSelectComponent,
    FormsModule,
    FormTextFieldComponent,
    FormTimePickerComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class KeyEntryModalComponent implements OnInit {
  readonly data = inject<KeyEntryModalInput>(MAT_DIALOG_DATA);
  readonly dialogRef =
    inject<MatDialogRef<KeyEntryModalComponent>>(MatDialogRef);
  private readonly _arriveService = inject(ArriveService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly fb = inject(FormBuilder);
  private readonly locationService = inject(LocationService);

  readonly CONSTANTS = KEY_ENTRY_MODAL_CONSTANTS;
  readonly FORM_CONTROLS = KEY_ENTRY_FORM_CONTROLS;
  readonly OPERATION_TYPES = OperationTypes;
  readonly SPECIAL_CHARS = SpecialCharacters;
  loadServiceLevelOptions = LOAD_SERVICE_LEVEL_OPTIONS;

  keyEntryForm!: FormGroup;
  location?: LocationProfile;
  defaultEndTime = '';
  equipmentTypeOptions = signal<IOption[]>([]);
  maxDate: Date = new Date();
  minDate: Date = new Date(
    this.maxDate.getFullYear(),
    this.maxDate.getMonth(),
    this.maxDate.getDate() - 5,
  );

  defaultStartTime = this.getFormTime();
  sortOptions = SORT_OPTIONS.sort((a, b) =>
    String(a.value).localeCompare(String(b.value)),
  );

  ngOnInit(): void {
    this.initializeForm();
    this.getArriveDepartUldType();
    this.getLocationDetails();
  }

  getArriveDepartUldType(): void {
    this._arriveService
      .getArriveDepartUldType()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((response) => {
          const uldTypeOptions = response.response || [];
          uldTypeOptions
            .filter((option) => option.arriveable || option.departable)
            .forEach((o) => {
              const option = { ...o, label: o.fulltext, value: o.code };
              this.equipmentTypeOptions.update((val) => [...val, option]);
            });
          this.keyEntryForm
            .get(this.FORM_CONTROLS.EQUIPMENT_TYPE)
            ?.setValue(this.equipmentTypeOptions()[0]?.value);
        }),
      )
      .subscribe();
  }

  getFormTime(): any {
    const currentDate = new Date();
    const hours = currentDate.getHours().toString();
    const minutes = currentDate.getMinutes().toString();
    const tranformHours = hours.length > 1 ? hours : '0' + hours;
    const tranformMinutes = minutes.length > 1 ? minutes : '0' + minutes;

    console.log('s', `${tranformHours}:${tranformMinutes}`);
    return `${tranformHours}:${tranformMinutes}`;
  }

  getLocationDetails(): void {
    this.locationService
      .getCurrentLocation$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((value) => !!value),
        map((locationConfig) => {
          if (locationConfig.location) {
            this.location = locationConfig?.location;
            if (this.data.operationType === OperationTypes.ARRIVE) {
              this.keyEntryForm
                .get(KEY_ENTRY_FORM_CONTROLS.DESTINATION_CC)
                ?.setValue(
                  locationConfig.location?.locationDetails.country.isoCode,
                );
              this.keyEntryForm
                .get(KEY_ENTRY_FORM_CONTROLS.DESTINATION_SLIC)
                ?.setValue(locationConfig.location?.locationDetails.pkgSlic);
            } else {
              this.keyEntryForm.patchValue({
                [KEY_ENTRY_FORM_CONTROLS.ORIGIN_CC]:
                  locationConfig.location?.locationDetails.country.isoCode,
                [KEY_ENTRY_FORM_CONTROLS.ORIGIN_SLIC]:
                  locationConfig.location?.locationDetails.pkgSlic,
              });
            }
          }
        }),
      )
      .subscribe();
  }

  initializeForm(): void {
    this.keyEntryForm = this.fb.group({
      [KEY_ENTRY_FORM_CONTROLS.ORIGIN_CC]: [
        {
          // For mocking purpose
          value: this.data.operationType === OperationTypes.DEPART ? 'GB' : '',
          disabled: this.data.operationType === OperationTypes.DEPART,
        },
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.ORIGIN_SLIC]: [
        {
          // For mocking purpose
          value: this.data.operationType === OperationTypes.DEPART ? '123' : '',
          disabled: this.data.operationType === OperationTypes.DEPART,
        },
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.ORIGIN_SORT]: [
        this.sortOptions[0]?.value,
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.DESTINATION_CC]: [
        {
          // For mocking purpose
          value: this.data.operationType === OperationTypes.ARRIVE ? 'GB' : '',
          disabled: this.data.operationType === OperationTypes.ARRIVE,
        },
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.DESTINATION_SLIC]: [
        {
          // For mocking purpose
          value: this.data.operationType === OperationTypes.ARRIVE ? '123' : '',
          disabled: this.data.operationType === OperationTypes.ARRIVE,
        },
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.DESTINATION_SORT]: [
        this.sortOptions[0]?.value,
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.EQUIPMENT_NUMBER]: ['', [Validators.required]],
      [KEY_ENTRY_FORM_CONTROLS.EQUIPMENT_TYPE]: ['', [Validators.required]],
      [KEY_ENTRY_FORM_CONTROLS.SORT_DATE]: [new Date(), [Validators.required]],
      [KEY_ENTRY_FORM_CONTROLS.LOAD_SERVICE_LEVEL]: [
        this.loadServiceLevelOptions[0]?.value,
        [Validators.required],
      ],
      [KEY_ENTRY_FORM_CONTROLS.TIME]: [
        this.getFormTime(),
        [Validators.required],
      ],
    });
  }

  onExit(): void {
    this.commonPopupUtils.openExitModal(this.keyEntryForm.dirty);
  }

  resetForm(): void {
    this.keyEntryForm.reset();
    if (this.data.operationType === OperationTypes.DEPART) {
      this.keyEntryForm.get(KEY_ENTRY_FORM_CONTROLS.ORIGIN_CC)?.setValue('GB');
      this.keyEntryForm
        .get(KEY_ENTRY_FORM_CONTROLS.ORIGIN_SLIC)
        ?.setValue('123');
    } else {
      this.keyEntryForm
        .get(KEY_ENTRY_FORM_CONTROLS.DESTINATION_CC)
        ?.setValue(this.location?.locationDetails.country);
      this.keyEntryForm
        .get(KEY_ENTRY_FORM_CONTROLS.DESTINATION_SLIC)
        ?.setValue(this.location?.locationDetails.pkgSlic);
    }
  }

  submit(): void {
    const formData = this.keyEntryForm.getRawValue();
    const time = formData[KEY_ENTRY_FORM_CONTROLS.TIME].split(':').join('');
    const sortDate = formatDate(
      formData[KEY_ENTRY_FORM_CONTROLS.SORT_DATE],
      'yyyy-MM-dd',
      'en-US',
    );
    this.dialogRef.close({
      ...formData,
      [KEY_ENTRY_FORM_CONTROLS.TIME]: time,
      sortDate: sortDate,
      localTime: time,
    });
  }
}
