import { Component, input } from '@angular/core';
import { IonCol, IonRow } from '@ionic/angular/standalone';

@Component({
  selector: 'app-table-sorting-box',
  templateUrl: './table-sorting-box.component.html',
  styleUrls: ['./table-sorting-box.component.scss'],
  imports: [IonRow, IonCol],
})
export class TableSortingBoxComponent {
  readonly sortAddedAsc = input.required<boolean>();
  readonly title = input.required<string>();
  readonly rightAlign = input(false);
  readonly width = input(146);
  readonly customClass = input('');
}
