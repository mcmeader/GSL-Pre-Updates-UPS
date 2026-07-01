import { NgClass } from '@angular/common';
import {
  AfterViewInit,
  Component,
  EventEmitter,
  forwardRef,
  inject,
  Injector,
  Input,
  OnChanges,
  OnInit,
  Output,
  SimpleChanges,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControl,
} from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
import { NgSelectModule } from '@ng-select/ng-select';
import { SpecialCharacters } from 'src/app/core/enums/special-characters.enum';
import {
  onChangeType,
  onTouchType,
} from 'src/app/core/models/common/custom.component.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  IMAGE_SRC,
  STATUS_OPTIONS,
  VALIDATION_MESSAGE,
} from '../../../shared-constants';
import { DropdownPosition } from './form-select.constants';
import { IOption } from './form-select.model';

@Component({
  selector: 'app-form-select',
  templateUrl: './form-select.component.html',
  styleUrls: ['./form-select.component.scss'],
  imports: [NgSelectModule, FormsModule, NgClass, MatTooltipModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormSelectComponent),
      multi: true,
    },
  ],
})
export class FormSelectComponent
  implements ControlValueAccessor, OnInit, AfterViewInit, OnChanges
{
  private readonly _injector = inject(Injector);
  private readonly _commonUtils = inject(CommonUtils);

  @Input({ required: true }) options!: IOption[];
  @Input() selectedOption!: string;
  @Input() label = '';
  @Input() customClass = '';
  @Input() required = false;
  @Input() placeholder = '';
  @Input() isAppendToBody = false;
  @Input() isSearchable = true;
  @Input() isDisabled = false;
  @Input() hasAltHeight = false;
  @Input() hasSmallSelect = false;
  @Input() showBlank = false;
  @Input() hasTooltip = false;
  @Input() tooltipText = '';
  @Input() dropdownPosition: DropdownPosition = DropdownPosition.AUTO;
  @Output() update = new EventEmitter();

  onChange: onChangeType = () => {};
  onTouch: onTouchType = () => {};
  hasIcons = false;
  control!: FormControl;

  readonly CONSTANTS = { ...VALIDATION_MESSAGE };
  readonly IMAGES = IMAGE_SRC;
  readonly IMAGE_OPTIONS = STATUS_OPTIONS;

  ngOnInit(): void {
    this.hasIcons = this.options?.some(
      (value) =>
        value.label === STATUS_OPTIONS.ACTIVE ||
        value.value === STATUS_OPTIONS.ACTIVE ||
        value.label === STATUS_OPTIONS.DEACTIVATED ||
        value.value === STATUS_OPTIONS.DEACTIVATED,
    );
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes.options?.firstChange && changes.options?.currentValue) {
      this.options = [...changes.options.currentValue];
    }
  }

  // The form control is only set after initialization
  ngAfterViewInit(): void {
    const ngControl = this._injector.get(NgControl, null);
    if (ngControl) {
      this.control = ngControl.control as FormControl;
    }
  }
  registerOnChange(fn: onChangeType): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: onTouchType): void {
    this.onTouch = fn;
  }

  writeValue(value: string) {
    this.selectedOption = value;
  }

  onModelChange(e: string) {
    this.selectedOption = this.showBlank ? '' : e;
    this.onChange(e);
    this.update.emit(e);
  }

  customSearchFn(term: string, item: string) {
    return item.toLowerCase().includes(term?.toLowerCase());
  }

  get hasError() {
    return (
      this.control?.invalid && (this.control?.dirty || this.control?.touched)
    );
  }

  allowAlphaNumericOnly($event: KeyboardEvent) {
    this._commonUtils.preventSpecialCharacters(
      $event,
      SpecialCharacters.ALPHABET_NUMBER,
    );
  }
}
