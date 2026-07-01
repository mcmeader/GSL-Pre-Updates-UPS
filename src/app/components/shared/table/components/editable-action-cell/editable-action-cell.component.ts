import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';

@Component({
  selector: 'app-editable-action-cell',
  imports: [IonButton, IonIcon],
  templateUrl: './editable-action-cell.component.html',
  styleUrl: './editable-action-cell.component.scss',
})
export class EditableActionCellComponent {
  readonly isEditVisible = input.required<boolean>();
  readonly isFormInvalid = input.required<boolean>();

  readonly cancelClick = output<void>();
  readonly deleteClick = output<void>();
  readonly editClick = output<void>();
  readonly saveClick = output<void>();
}
