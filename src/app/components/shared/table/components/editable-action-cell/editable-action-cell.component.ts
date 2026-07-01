import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { IMAGE_SRC } from '../../../shared-constants';

@Component({
  selector: 'app-editable-action-cell',
  imports: [IonButton, IonIcon],
  templateUrl: './editable-action-cell.component.html',
  styleUrl: './editable-action-cell.component.scss',
})
export class EditableActionCellComponent {
  readonly SRC = IMAGE_SRC;

  readonly isEditVisible = input();
  readonly isFormInvalid = input();

  readonly saveClick = output();
  readonly cancelClick = output();
  readonly editClick = output();
  readonly deleteClick = output();
}
