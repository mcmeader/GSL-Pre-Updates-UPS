import { Component, inject, input, output } from '@angular/core';
import type { AbstractControl } from '@angular/forms';
import { NgControl } from '@angular/forms';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormControlBase } from '../form-base';
import { formNgConnector } from '../form-ng-connector';
import type { RequiredInputs } from './form-date-picker.model';

@Component({
  selector: 'app-form-date-picker',
  templateUrl: './form-date-picker.component.html',
  styleUrls: ['./form-date-picker.component.scss'],
  imports: [
    MatDatepickerModule,
    MatFormFieldModule,
    MatInputModule,
    MatNativeDateModule,
  ],
})
export class FormDatePickerComponent extends FormControlBase<Date> {
  private readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly enabledDates = input<Date[]>([]);
  readonly placeholder = input('');

  readonly valueChange = output<Date>();

  filterDates = (date: Date | null): boolean => {
    const enabledDates = this.enabledDates();
    if (!enabledDates.length) {
      return true;
    }
    if (!date) return false;
    return enabledDates.some((d) => d.toDateString() === date.toDateString());
  };

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
  }

  protected override get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  onBlur(): void {
    this.markTouched();
  }

  onDateChange(v: Date | null): void {
    this.setValue(v);
  }
}
