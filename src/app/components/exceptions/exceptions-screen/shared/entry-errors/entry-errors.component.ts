import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { VALIDATION_MESSAGE } from 'src/app/components/shared/shared-constants';
import { ERRORS } from './entry-errors.constants';

@Component({
  selector: 'app-entry-errors',
  templateUrl: './entry-errors.component.html',
  styleUrls: ['./entry-errors.component.scss'],
  standalone: false,
})
export class EntryErrorsComponent {
  @Input() form!: FormGroup;

  readonly ERRORS = { ...VALIDATION_MESSAGE, ...ERRORS };
}
