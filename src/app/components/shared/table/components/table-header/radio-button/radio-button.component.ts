import { Component, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonCol, IonRadio, IonRadioGroup } from '@ionic/angular/standalone';
import type { RadioInput } from '../table-header.model';
import { CONSTS } from './radio-button.constants';

@Component({
  selector: 'app-radio-button',
  templateUrl: './radio-button.component.html',
  styleUrls: ['./radio-button.component.scss'],
  imports: [IonCol, FormsModule, IonRadioGroup, IonRadio],
})
export class RadioButtonComponent {
  readonly inputOptions = input.required<RadioInput>();

  readonly buttonChange = output<CustomEvent>();

  readonly CONSTS = CONSTS;
}
