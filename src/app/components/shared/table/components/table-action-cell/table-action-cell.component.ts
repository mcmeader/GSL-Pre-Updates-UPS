import { Component, input, output } from '@angular/core';
import { IonIcon } from '@ionic/angular/standalone';
import type { RequiredInputs } from './table-action-cell.model';

@Component({
  selector: 'app-table-action-cell',
  imports: [IonIcon],
  templateUrl: './table-action-cell.component.html',
  styleUrls: ['./table-action-cell.component.scss'],
})
export class TableActionCellComponent {
  readonly requiredInputs = input.required<RequiredInputs>();

  readonly emitDeleteButton = output<void>();
  readonly emitEditButton = output<void>();
}
