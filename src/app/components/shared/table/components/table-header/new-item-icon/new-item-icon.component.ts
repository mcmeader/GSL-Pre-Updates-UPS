import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { DISPLAY_CONSTS } from '../table-header.constants';

@Component({
  selector: 'app-new-item-icon',
  imports: [IonButton, IonIcon],
  templateUrl: './new-item-icon.component.html',
  styleUrls: ['./new-item-icon.component.scss'],
})
export class NewItemIconComponent {
  readonly isDisabled = input(false);

  readonly addItem = output<void>();

  readonly DISP_CONSTANTS = DISPLAY_CONSTS;
}
