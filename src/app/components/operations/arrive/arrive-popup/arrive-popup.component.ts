import { DatePipe } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormTimePickerComponent } from '@shared/form/form-time-picker/form-time-picker.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { ARRIVE_POPUP_CONSTANTS } from './arrive-popup.constants';

@Component({
  selector: 'app-arrive-popup',
  templateUrl: './arrive-popup.component.html',
  styleUrls: ['./arrive-popup.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormTimePickerComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class ArrivePopupComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly datePipe = inject(DatePipe);
  private readonly dialogRef =
    inject<MatDialogRef<ArrivePopupComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTANTS = ARRIVE_POPUP_CONSTANTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  arriveForm!: FormGroup;
  defaultArriveTime = '';
  maxDate: Date = new Date();
  minDate: Date = new Date(
    this.maxDate.getFullYear(),
    this.maxDate.getMonth(),
    this.maxDate.getDate() - 3,
  );

  ngOnInit(): void {
    this.arriveForm = this.fb.group({
      arriveDate: ['', Validators.compose([Validators.required])],
      arriveTime: ['', Validators.compose([Validators.required])],
    });
  }

  onClose(): void {
    this.dialogRef.close();
  }

  preventSpecialCharacters(event: KeyboardEvent): boolean {
    return this.commonUtils.preventSpecialCharacters(
      event,
      SpecialCharacters.TIME,
    );
  }

  submit(): void {
    const transformedDate = this.datePipe.transform(
      this.arriveForm?.get('arriveDate')?.value,
      'yyy-MM-dd',
    );
    const arriveTime = this.arriveForm
      ?.get('arriveTime')
      ?.value.split(':')
      .join('');
    this.dialogRef.close({
      arriveDate: transformedDate,
      arriveTime,
    });
  }
}
