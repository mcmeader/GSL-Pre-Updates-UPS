import {
  Component,
  EventEmitter,
  forwardRef,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import {
  onChangeType,
  onTouchType,
} from 'src/app/core/models/common/custom.component.model';
import { IMAGE_SRC } from '../../../shared-constants';

@Component({
  selector: 'app-form-date-picker',
  templateUrl: './date-picker.component.html',
  styleUrls: ['./date-picker.component.scss'],
  imports: [
    MatFormFieldModule,
    FormsModule,
    MatInputModule,
    MatDatepickerModule,
  ],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true,
    },
  ],
})
export class DatePickerComponent implements ControlValueAccessor, OnInit {
  @Input() minDate!: Date;
  @Input() maxDate!: Date;
  @Input() value!: Date;
  @Input() required = false;
  @Input() placeholder = '';
  @Input() disabled = false;
  @Input() icon = IMAGE_SRC.ENABLED_CALENDAR;
  @Input() readOnly = true;
  @Input() isSuffixIcon = false;
  @Input() width: string = '';
  @Input() customClass = '';
  @Input() enabledDates: Date[] = [];

  @Output() valueChange = new EventEmitter<Date>();

  onChange: onChangeType = () => {};
  onTouch: onTouchType = () => {};
  date!: Date;
  disabledIcon = IMAGE_SRC.DISABLED_CALENDAR;
  ngOnInit(): void {
    this.writeValue(this.value);
  }

  registerOnChange(fn: onChangeType): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: onTouchType): void {
    this.onTouch = fn;
  }

  writeValue(value: Date) {
    this.date = value;
  }

  onModelChange(e: Date) {
    this.date = e;
    this.onChange(e);
    this.writeValue(e);
    this.valueChange.emit(e);
  }

  // Date filter function used by mat-datepicker
  filterDates = (date: Date | null): boolean => {
    if (!this.enabledDates.length) {
      return true;
    }
    if (!date) return false;

    return this.enabledDates.some(
      (d) => d.toDateString() === date.toDateString(),
    );
  };
}
