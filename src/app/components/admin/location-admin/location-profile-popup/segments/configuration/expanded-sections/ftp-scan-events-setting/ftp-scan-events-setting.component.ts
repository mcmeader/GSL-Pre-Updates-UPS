import { Component, inject, input } from '@angular/core';
import type { FormArray, FormGroup } from '@angular/forms';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import {
  IonButton,
  IonCol,
  IonGrid,
  IonIcon,
  IonRow,
} from '@ionic/angular/standalone';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { CONSTS } from './ftp-scan-events-setting.constants';

@Component({
  selector: 'app-ftp-scan-events-setting',
  templateUrl: './ftp-scan-events-setting.component.html',
  styleUrl: './ftp-scan-events-setting.component.scss',
  imports: [
    FormCheckboxComponent,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonGrid,
    IonIcon,
    IonRow,
    ReactiveFormsModule,
  ],
})
export class FtpScanEventsSettingComponent {
  private fb = inject(FormBuilder);

  readonly form = input.required<FormGroup>();

  readonly CONSTANTS = CONSTS;

  addFtpScanRow(): void {
    const newVal = this.fb.group({
      id: 0,
      locationId: 0,
      isftps: false,
      isSecureftp: [false],
      hostName: [''],
      directory: [''],
      userName: [''],
      password: [''],
      sftpPortnum: [''],
    });
    this.getArray.push(newVal);
  }

  deleteFtpScanRow(index: number): void {
    if (this.getArray.length > 1) {
      this.getArray.removeAt(index);
    } else {
      this.getArray.controls[index]?.reset();
    }
    this.getArray.markAsTouched();
    this.getArray.markAsDirty();
  }

  get getArray(): any {
    return this.form().get('ftpEvents') as FormArray;
  }
}
