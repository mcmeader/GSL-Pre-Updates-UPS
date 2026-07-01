import { Component, Input } from '@angular/core';
import { InterceptSummary } from 'src/app/core/models/exceptions/intercepts.model';
import { DROPDOWN_TEXTS } from './table-intercept-dropdown.constants';

@Component({
  selector: 'app-table-intercept-dropdown',
  templateUrl: './table-intercept-dropdown.component.html',
  styleUrls: ['./table-intercept-dropdown.component.scss'],
  standalone: false,
})
export class TableInterceptDropdownComponent {
  @Input({ required: true }) data!: InterceptSummary;

  readonly HEADERS = DROPDOWN_TEXTS.HEADERS;
  readonly LABELS = DROPDOWN_TEXTS.LABELS;
}
