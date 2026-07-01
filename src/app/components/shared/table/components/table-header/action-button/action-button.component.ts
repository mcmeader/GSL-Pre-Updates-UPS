import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import type { RequiredInputs } from './action-button.model';

@Component({
  selector: 'app-action-button',
  templateUrl: './action-button.component.html',
  styleUrls: ['./action-button.component.scss'],
  imports: [IonButton, IonIcon],
})
export class ActionButtonComponent {
  readonly requiredInputs = input.required<RequiredInputs>();
  readonly buttonFill = input('default');

  readonly addItem = output<void>();
}
