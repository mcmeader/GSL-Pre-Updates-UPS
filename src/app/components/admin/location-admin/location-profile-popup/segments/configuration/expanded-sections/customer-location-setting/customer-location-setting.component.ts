import { Component, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { NgOptionComponent, NgSelectComponent } from '@ng-select/ng-select';
import {
  CVIS_OPTIONS,
  HEADER_VALUES,
  ROW_VALUES,
} from './customer-location-setting.constants';

@Component({
  selector: 'app-customer-location-setting',
  templateUrl: './customer-location-setting.component.html',
  styleUrl: './customer-location-setting.component.scss',
  imports: [
    FormsModule,
    IonCol,
    IonRow,
    NgOptionComponent,
    NgSelectComponent,
    ReactiveFormsModule,
  ],
})
export class CustomerLocationSettingComponent {
  readonly form = input.required<FormGroup>();

  readonly HEADERS = HEADER_VALUES;
  readonly OPTIONS = CVIS_OPTIONS;
  readonly TABLE_DATA = ROW_VALUES;
}
