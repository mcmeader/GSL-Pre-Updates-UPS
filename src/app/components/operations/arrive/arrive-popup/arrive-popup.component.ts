import { DatePipe } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { ARRIVE_POPUP_CONSTANTS } from './arrive-popup.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { SpecialCharacters } from 'src/app/core/enums';

@Component({
  selector: 'app-arrive-popup',
  templateUrl: './arrive-popup.component.html',
  styleUrls: ['./arrive-popup.component.scss'],
  standalone: false,
})
export class ArrivePopupComponent implements OnInit {
  readonly CONSTANTS = ARRIVE_POPUP_CONSTANTS;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly SpecialCharacters = SpecialCharacters;

  arriveForm!: FormGroup;
  maxDate: Date = new Date();
  minDate: Date = new Date(
    this.maxDate.getFullYear(),
    this.maxDate.getMonth(),
    this.maxDate.getDate() - 3,
  );

  defaultArriveTime = '';

  constructor(
    private fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<ArrivePopupComponent>,
    private datePipe: DatePipe,
    public commonUtils: CommonUtils,
  ) {}

  /**
   *OnInit life cycle hook
   * @memberof ArrivePopupComponent
   */
  ngOnInit() {
    this.arriveForm = this.fb.group({
      arriveDate: ['', Validators.compose([Validators.required])],
      arriveTime: ['', Validators.compose([Validators.required])],
    });
  }
  /**
   *on close
   * @memberof ArrivePopupComponent
   */
  onClose() {
    this.dialogRef.close();
  }

  preventSpecialCharacters(event: KeyboardEvent): boolean {
    return this.commonUtils.preventSpecialCharacters(
      event,
      SpecialCharacters.TIME,
    );
  }

  /**
   *submit
   * @memberof ArrivePopupComponent
   */
  submit() {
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
