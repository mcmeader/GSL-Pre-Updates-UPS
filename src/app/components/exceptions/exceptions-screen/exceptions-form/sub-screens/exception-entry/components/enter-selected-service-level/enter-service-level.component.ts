import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { map, take } from 'rxjs';
import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { ServiceLevelType } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { COMMON_CONSTS } from '../../../../../shared/common-constants.constants';
import { CONSTS } from './enter-service-level.constants';

@Component({
  selector: 'app-enter-service-level',
  templateUrl: './enter-service-level.component.html',
  styleUrls: ['./enter-service-level.component.scss'],
  standalone: false,
})
export class EnterServiceLevelComponent implements OnInit {
  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS };
  readonly BUTTON_TYPES = BUTTON_TYPES;

  serviceForm!: FormGroup;
  serviceLevel!: IOption;
  serviceLevelOptions!: IOption[];

  constructor(
    public dialogRef: MatDialogRef<EnterServiceLevelComponent>,
    private exceptionsService: ExceptionsScreenService,
    private fb: FormBuilder,
  ) {}

  ngOnInit(): void {
    this.serviceForm = this.fb.group({
      serviceLevel: [null, Validators.compose([Validators.required])],
    });

    this.exceptionsService
      .getServiceLevels()
      .pipe(
        take(1),
        map((value) => value.response.serviceTypes),
      )
      .subscribe((serviceLevels: ServiceLevelType[]) => {
        this.serviceLevelOptions = serviceLevels
          .map((val) => ({ label: val.serviceType, value: val.code }))
          .sort((a, b) => a.label.localeCompare(b.label));
      });
  }

  rightClick() {
    const val = this.serviceLevelOptions.find(
      (val) => val.value === this.serviceForm.get('serviceLevel')?.value,
    );
    this.dialogRef.close(val?.label);
  }
}
