import { DatePipe, formatDate } from '@angular/common';
import { Component, DestroyRef, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { SpecialCharacters } from 'src/app/core/enums';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { DEPART_POPUP_CONSTANTS } from './depart-popup.constants';

@Component({
  selector: 'app-depart-popup',
  templateUrl: './depart-popup.component.html',
  styleUrls: ['./depart-popup.component.scss'],
  standalone: false,
})
export class DepartPopupComponent implements OnInit {
  readonly CONSTANTS = DEPART_POPUP_CONSTANTS;
  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly SpecialCharacters = SpecialCharacters;

  departForm!: FormGroup;
  maxDate!: Date;
  minDate!: Date;

  constructor(
    private fb: FormBuilder,
    private readonly dialogRef: MatDialogRef<DepartPopupComponent>,
    private datePipe: DatePipe,
    public commonUtils: CommonUtils,
    private locationService: LocationService,
    private destroy: DestroyRef,
  ) {}

  /**
   *OnInit life cycle hook
   * @memberof DepartPopupComponent
   */
  ngOnInit() {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        const formattedDate = this.commonUtils.createLocalDate(
          formatDate(new Date(), 'MMM d, yyyy', 'en-US'),
          formatDate(new Date(), 'HH:mm', 'en-US'),
          val.location?.locationDetails.timeZone ?? '',
        );

        this.maxDate = formattedDate;
        this.minDate = new Date(
          formattedDate.getFullYear(),
          formattedDate.getMonth(),
          formattedDate.getDate() - 3,
        );
      });

    this.departForm = this.fb.group({
      departDate: ['', Validators.compose([Validators.required])],
      departTime: ['', Validators.compose([Validators.required])],
    });
  }

  /**
   *on close
   * @memberof DepartPopupComponent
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
   * @memberof DepartPopupComponent
   */
  submit() {
    const transformedDate = this.datePipe.transform(
      this.departForm?.get('departDate')?.value,
      'yyy-MM-dd',
    );

    this.dialogRef.close({
      departDate: transformedDate,
      departTime: this.departForm?.get('departTime')?.value,
    });
  }
}
