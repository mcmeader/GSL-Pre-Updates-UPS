import { Component, input, output } from '@angular/core';
import {
  IonButton,
  IonCard,
  IonCardContent,
  IonCardHeader,
  IonCardTitle,
} from '@ionic/angular/standalone';
import type { RequiredInputs } from './home-card.model';

@Component({
  selector: 'app-home-card',
  imports: [IonCard, IonCardContent, IonCardHeader, IonButton, IonCardTitle],
  templateUrl: './home-card.component.html',
  styleUrl: './home-card.component.scss',
})
export class HomeCardComponent {
  readonly requiredInputs = input.required<RequiredInputs>();

  buttonClick = output<void>();
}
