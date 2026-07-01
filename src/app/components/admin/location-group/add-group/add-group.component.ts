import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { LocationService } from '@services/admin/location/location.service';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { take, tap } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { DISPLAY_TEXT } from './add-group.constants';

@Component({
  selector: 'app-add-group',
  templateUrl: './add-group.component.html',
  styleUrls: ['./add-group.component.scss'],
  imports: [
    FormsModule,
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class AddGroupComponent implements OnInit {
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private dialogRef = inject<MatDialogRef<AddGroupComponent>>(MatDialogRef);
  private fb = inject(FormBuilder);
  private locationService = inject(LocationService);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTANTS = DISPLAY_TEXT;
  readonly REGEX = SpecialCharacters.ALPHABET_NUMBER;

  groupForm!: FormGroup;

  ngOnInit(): void {
    this.groupForm = this.fb.group({
      groupCode: ['', [Validators.required, Validators.maxLength(10)]],
      description: ['', [Validators.required, Validators.maxLength(30)]],
    });
  }

  onClose(): void {
    this.commonPopupUtils.openExitModal(this.groupForm.dirty);
  }

  onReset(): void {
    this.groupForm.reset();
  }

  onSubmit(): void {
    const payload = {
      code: this.groupForm.get('groupCode')?.value,
      name: this.groupForm.get('description')?.value,
    };
    this.locationService
      .addLocationGroup(payload)
      .pipe(
        take(1),
        tap((response) => {
          if (response.code === 200) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          }
          this.dialogRef.close(this.groupForm.value);
        }),
      )
      .subscribe();
  }
}
