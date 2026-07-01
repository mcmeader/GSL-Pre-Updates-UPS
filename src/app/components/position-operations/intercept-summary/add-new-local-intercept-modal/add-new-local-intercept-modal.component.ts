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
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { CommonUtils } from '@utils/common/common.utils';
import { CONST, FormType } from './add-new-local-intercept-modal.constant';

@Component({
  selector: 'app-add-new-local-intercept-modal',
  templateUrl: './add-new-local-intercept-modal.component.html',
  styleUrls: ['./add-new-local-intercept-modal.component.scss'],
  imports: [
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class AddNewLocalInterceptModalComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  readonly dialogRef =
    inject<MatDialogRef<AddNewLocalInterceptModalComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);

  readonly CONST = CONST;
  readonly SPECIAL_CHARS = SpecialCharacters;

  readonly FormType = FormType;
  localInterceptForm!: FormGroup;
  activeFormType = FormType.ADD;

  ngOnInit(): void {
    this.initForm();
  }

  initForm(): void {
    this.localInterceptForm = this.fb.group({
      trackingNumber: ['', [Validators.required, Validators.maxLength(18)]],
    });
  }
}
