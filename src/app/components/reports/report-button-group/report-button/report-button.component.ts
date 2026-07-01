import { Component, input, output } from '@angular/core';
import { IonCard, IonCol, IonIcon, IonRow } from '@ionic/angular/standalone';
import type { RequiredInputs } from './report-button.model';

@Component({
  selector: 'app-report-button',
  templateUrl: './report-button.component.html',
  styleUrls: ['./report-button.component.scss'],
  imports: [IonCard, IonRow, IonCol, IonIcon],
})
export class ReportButtonComponent {
  readonly requiredInputs = input.required<RequiredInputs>();

  readonly emitButtonClick = output<Event>();
}
