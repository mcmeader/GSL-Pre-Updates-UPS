import { DatePipe, formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { LocationService } from '@services/admin/location/location.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormTimePickerComponent } from '@shared/form/form-time-picker/form-time-picker.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { DEPART_POPUP_CONSTANTS } from './depart-popup.constants';

@Component({
  selector: 'app-depart-popup',
  templateUrl: './depart-popup.component.html',
  styleUrls: ['./depart-popup.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormsModule,
    FormTimePickerComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class DepartPopupComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly datePipe = inject(DatePipe);
  private readonly dialogRef =
    inject<MatDialogRef<DepartPopupComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly locationService = inject(LocationService);
  private readonly destroy = inject(DestroyRef);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTANTS = DEPART_POPUP_CONSTANTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  departForm!: FormGroup;
  maxDate: Date = new Date();
  minDate: Date = new Date(
    this.maxDate.getFullYear(),
    this.maxDate.getMonth(),
    this.maxDate.getDate() - 3,
  );

  ngOnInit(): void {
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

  onClose(): void {
    this.dialogRef.close();
  }

  preventSpecialCharacters(event: KeyboardEvent): boolean {
    return this.commonUtils.preventSpecialCharacters(
      event,
      SpecialCharacters.TIME,
    );
  }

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
