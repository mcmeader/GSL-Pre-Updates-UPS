import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { SpecialCharacters } from 'src/app/core/enums';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { CONST, FormType } from './add-new-local-intercept-modal.constant';

@Component({
  selector: 'app-add-new-local-intercept-modal',
  templateUrl: './add-new-local-intercept-modal.component.html',
  styleUrls: ['./add-new-local-intercept-modal.component.scss'],
  standalone: false,
})
export class AddNewLocalInterceptModalComponent implements OnInit {
  readonly CONST = CONST;
  readonly SpecialCharacters = SpecialCharacters;
  readonly FormType = FormType;
  readonly IMAGES = IMAGE_SRC;

  localInterceptForm!: FormGroup;
  activeFormType = FormType.ADD;
  constructor(
    public readonly dialogRef: MatDialogRef<AddNewLocalInterceptModalComponent>,
    private fb: FormBuilder,
    public readonly commonUtils: CommonUtils,
  ) {}

  /**
   * OnInit Lifecycle hook
   *
   * @memberof AddNewLocalInterceptModalComponent
   */
  ngOnInit(): void {
    this.initForm();
  }
  /**
   * Init form with form controls
   *
   * @memberof AddNewLocalInterceptModalComponent
   */
  initForm() {
    this.localInterceptForm = this.fb.group({
      trackingNumber: [
        '',
        Validators.compose([Validators.required, Validators.maxLength(18)]),
      ],
    });
  }
}
