import { Component, inject, input, output } from '@angular/core';
import type { AbstractControl } from '@angular/forms';
import { FormsModule, NgControl } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { NgxMatTimepickerModule } from 'ngx-mat-timepicker';
import { FormControlBase } from '../form-base';
import { formNgConnector } from '../form-ng-connector';
import type { RequiredInputs } from './form-time-picker.model';

@Component({
  selector: 'app-form-time-picker',
  imports: [
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    NgxMatTimepickerModule,
  ],
  templateUrl: './form-time-picker.component.html',
  styleUrls: ['./form-time-picker.component.scss'],
})
export class FormTimePickerComponent extends FormControlBase<string> {
  private readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });

  readonly requiredInputs = input.required<RequiredInputs>();

  readonly inputChangedEvent = output<string>();

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
  }

  get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  onBlur(): void {
    this.markTouched();
  }

  onTimeSet(v: string): void {
    this.writeValue(v);
    this.markTouched();
    this.inputChangedEvent.emit(v);
  }
}
