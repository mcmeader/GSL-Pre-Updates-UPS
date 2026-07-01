import { Component, input, output } from '@angular/core';
import { DISPLAY_CONSTS } from './excel-icon.constants';

@Component({
  selector: 'app-excel-icon',
  templateUrl: './excel-icon.component.html',
  styleUrls: ['./excel-icon.component.scss'],
})
export class ExcelIconComponent {
  readonly isDisabled = input(false);

  readonly exportExcelEvent = output<void>();

  readonly DISP_CONSTS = DISPLAY_CONSTS;
}
