import { Component, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { NgOptionComponent, NgSelectComponent } from '@ng-select/ng-select';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { CONSTS, DELAY_OPTIONS } from './edi-setting.constants';

@Component({
  selector: 'app-edi-setting',
  templateUrl: './edi-setting.component.html',
  styleUrl: './edi-setting.component.scss',
  imports: [
    FormCheckboxComponent,
    FormsModule,
    IonCol,
    IonRow,
    NgOptionComponent,
    NgSelectComponent,
    ReactiveFormsModule,
  ],
})
export class EdiSettingComponent {
  readonly form = input.required<FormGroup>();

  readonly CONSTANTS = CONSTS;
  readonly OPTIONS = DELAY_OPTIONS;

  updateValue($event: boolean): void {
    this.form().get('ediDelay')?.setValue($event);
  }
}
