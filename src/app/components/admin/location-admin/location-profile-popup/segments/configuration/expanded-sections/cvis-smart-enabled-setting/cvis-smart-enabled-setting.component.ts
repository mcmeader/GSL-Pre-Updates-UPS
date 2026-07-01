import { Component, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  IonCol,
  IonRadio,
  IonRadioGroup,
  IonRow,
} from '@ionic/angular/standalone';
import { NgOptionComponent, NgSelectComponent } from '@ng-select/ng-select';
import { CONSTS, CVIS_OPTIONS } from './cvis-smart-enabled-setting.constants';

@Component({
  selector: 'app-cvis-smart-enabled-setting',
  templateUrl: './cvis-smart-enabled-setting.component.html',
  styleUrl: './cvis-smart-enabled-setting.component.scss',
  imports: [
    FormsModule,
    IonCol,
    IonRadio,
    IonRadioGroup,
    IonRow,
    NgOptionComponent,
    NgSelectComponent,
    ReactiveFormsModule,
  ],
})
export class CvisSmartEnabledSettingComponent {
  readonly form = input.required<FormGroup>();

  readonly CONSTANTS = CONSTS;
  readonly OPTIONS = CVIS_OPTIONS;
}
