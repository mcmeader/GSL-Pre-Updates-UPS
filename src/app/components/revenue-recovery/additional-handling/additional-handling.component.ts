import { Component } from '@angular/core';
import { CONSTS } from './additional-handling.constants';

@Component({
  selector: 'app-additional-handling',
  templateUrl: './additional-handling.component.html',
  styleUrls: ['./additional-handling.component.scss'],
  standalone: false,
})
export class AdditionalHandlingComponent {
  readonly CONST = CONSTS;
}
