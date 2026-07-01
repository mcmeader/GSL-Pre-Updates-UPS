import { Component, input, output } from '@angular/core';
import { DISPLAY_CONSTS } from './filter-icon.constants';

@Component({
  selector: 'app-filter-icon',
  templateUrl: './filter-icon.component.html',
  styleUrls: ['./filter-icon.component.scss'],
})
export class FilterIconComponent {
  readonly isDisabled = input(false);

  readonly clearFilterEvent = output<void>();

  readonly DISP_CONSTS = DISPLAY_CONSTS;
}
