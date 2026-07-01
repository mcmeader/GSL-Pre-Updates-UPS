import type { AfterViewInit, OnInit } from '@angular/core';
import { Component, inject, NO_ERRORS_SCHEMA } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { UserService } from '@services/admin/user/user.service';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { take } from 'rxjs';
import { ReadOnlyFieldsComponent } from 'src/app/SCI/components/shared/read-only-fields/read-only-fields.component';
import type { CvisSwap } from 'src/app/SCI/core/model/cvis-swap.model';
import type { EdiSwap } from 'src/app/SCI/core/model/edi-swap.model';
import type { SwapData } from './add-edit-swap.constants';
import {
  ACTIVE_DROPDOWN_OPTIONS,
  AVAILABILITIES,
  CONSTANTS,
  DESTINATION_SORT_OPTIONS,
  LCDS,
  SERVICE_LEVEL_OPTIONS,
  SWAP_LOC_OPTIONS,
} from './add-edit-swap.constants';

@Component({
  selector: 'app-add-edit-swap',
  imports: [
    FormSelectComponent,
    FormTextFieldComponent,
    FormCheckboxComponent,
    FormDatePickerComponent,
    ReadOnlyFieldsComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
    ReadOnlyFieldsComponent,
  ],
  schemas: [NO_ERRORS_SCHEMA],
  templateUrl: './add-edit-swap.component.html',
  styleUrl: './add-edit-swap.component.scss',
})
export class AddEditSwapComponent implements OnInit, AfterViewInit {
  readonly dialogRef = inject<MatDialogRef<AddEditSwapComponent>>(MatDialogRef);
  data = inject<SwapData>(MAT_DIALOG_DATA);
  private fb = inject(FormBuilder);
  private userService = inject(UserService);

  readonly ACTIVE_DROPDOWN_OPTIONS = ACTIVE_DROPDOWN_OPTIONS;
  readonly AVAILABILITIES = AVAILABILITIES;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTANTS = CONSTANTS;
  readonly DEST_SORT_OPTIONS = DESTINATION_SORT_OPTIONS;
  readonly LCDS = LCDS;
  readonly SERVICE_OPTIONS = SERVICE_LEVEL_OPTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly SWAP_LOC_OPTIONS = SWAP_LOC_OPTIONS;

  defaultEffectiveDate!: Date;
  defaultExpiryDate!: Date;
  swapForm!: FormGroup;
  userName!: string;

  ngAfterViewInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(take(1))
      .subscribe((user) => {
        this.swapForm.get('name')?.setValue(user.loginId);
      });
  }

  ngOnInit(): void {
    this.defaultEffectiveDate = new Date(Date.now());
    this.defaultExpiryDate = new Date(Date.now());
    this.defaultExpiryDate.setFullYear(
      this.defaultExpiryDate.getFullYear() + 15,
    );
    this.defaultExpiryDate.setMonth(this.defaultExpiryDate.getMonth() + 3);
    this.defaultExpiryDate.setDate(this.defaultExpiryDate.getDay() + 5);

    this.swapForm = this.fb.group({
      name: [this.data.val?.name ?? ''],
      active: [
        this.data.val?.active ?? ACTIVE_DROPDOWN_OPTIONS[0]?.value,
        [Validators.required],
      ],
      effective: [
        this.data.val?.effective ?? this.defaultEffectiveDate,
        [Validators.required],
      ],
      expires: [
        this.data.val?.expires ?? this.defaultExpiryDate,
        [Validators.required],
      ],
      mon: [this.data.val?.mon ?? false, [Validators.required]],
      tue: [this.data.val?.tue ?? false, [Validators.required]],
      wed: [this.data.val?.wed ?? false, [Validators.required]],
      thu: [this.data.val?.thu ?? false, [Validators.required]],
      fri: [this.data.val?.fri ?? false, [Validators.required]],
      sat: [this.data.val?.sat ?? false, [Validators.required]],
      sun: [this.data.val?.sun ?? false, [Validators.required]],
      origCode: [this.data.val?.origCode ?? '', [Validators.required]],
      origSort: [this.data.val?.origSort ?? '', [Validators.required]],
      destSort: [this.data.val?.destSort ?? '', [Validators.required]],
      destSlic: [this.data.val?.destSlic ?? '', [Validators.required]],
      swapSlic: [this.data.val?.swapSlic ?? '', [Validators.required]],
      swapSort: [this.data.val?.swapSort ?? '', [Validators.required]],
      service: [this.data.val?.service ?? '', [Validators.required]],
      swapService: [this.data.val?.swapService ?? '', [Validators.required]],
      monLcd: [this.data.val?.monLcd ?? 0, [Validators.required]],
      tueLcd: [this.data.val?.tueLcd ?? 0, [Validators.required]],
      wedLcd: [this.data.val?.wedLcd ?? 0, [Validators.required]],
      thuLcd: [this.data.val?.thuLcd ?? 0, [Validators.required]],
      friLcd: [this.data.val?.friLcd ?? 0, [Validators.required]],
      satLcd: [this.data.val?.satLcd ?? 0, [Validators.required]],
      sunLcd: [this.data.val?.sunLcd ?? 0, [Validators.required]],
    });
    if (this.data.val?.id) {
      this.swapForm.addControl('id', this.fb.control(this.data.val?.id));
    }

    if (this.data.isEdi) {
      this.swapForm.addControl(
        'swapPkgLocRole',
        this.fb.control(
          this.data.val?.swapPkgLocRole ?? SWAP_LOC_OPTIONS[0]?.value,
          Validators.required,
        ),
      );
    }
  }

  clickExit(): void {
    this.dialogRef.close();
  }

  clickSave(): void {
    const body: EdiSwap | CvisSwap = this.swapForm.getRawValue();
    //Match to BE if applicable
    if (body?.swapPkgLocRole === 'none') {
      body.swapPkgLocRole = null;
    }
    this.dialogRef.close(body);
  }
}
