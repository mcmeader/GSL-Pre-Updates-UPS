import { Component, input, output, viewChild } from '@angular/core';
import {
  InputChangeEventDetail,
  IonCol,
  IonInput,
  IonRow,
} from '@ionic/angular/standalone';
import { DISP_CONSTANTS } from './header-search.constants';

@Component({
  selector: 'app-header-search',
  templateUrl: './header-search.component.html',
  styleUrls: ['./header-search.component.scss'],
  imports: [IonInput, IonCol, IonRow],
  standalone: true,
})
export class HeaderSearchComponent {
  readonly isDisabled = input(false);
  readonly emitTextChange = output();
  readonly emitClearChange = output();

  readonly input = viewChild.required(IonInput);

  readonly DISP_CONSTANTS = DISP_CONSTANTS;

  showCancelButton = false;

  clearSearch() {
    this.input().value = '';
    this.emitClearChange.emit();
  }

  sendTextChange($event: CustomEvent<InputChangeEventDetail>) {
    this.emitTextChange.emit($event);
  }
}
