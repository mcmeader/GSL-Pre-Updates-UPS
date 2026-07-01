import { Component, input } from '@angular/core';

@Component({
  selector: 'app-read-only-fields',
  templateUrl: './read-only-fields.component.html',
  styleUrls: ['./read-only-fields.component.scss'],
})
export class ReadOnlyFieldsComponent {
  readonly fieldText = input.required<string | number>();
  readonly labelText = input.required<string>();
}
