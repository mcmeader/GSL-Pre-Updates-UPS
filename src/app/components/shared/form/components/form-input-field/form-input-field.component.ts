import {
  AfterViewInit,
  Component,
  Injector,
  Input,
  forwardRef,
  inject,
  viewChild,
} from '@angular/core';
import {
  ControlValueAccessor,
  FormControl,
  FormsModule,
  NG_VALUE_ACCESSOR,
  NgControl,
  ReactiveFormsModule,
} from '@angular/forms';
import { IonInput, IonItem } from '@ionic/angular/standalone';
import { UppercaseDirective } from 'src/app/core/directives/uppercase/uppercase.directive';
import { SpecialCharacters } from 'src/app/core/enums';
import {
  onChangeType,
  onTouchType,
} from 'src/app/core/models/common/custom.component.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { VALIDATION_MESSAGE } from '../../../shared-constants';

@Component({
  selector: 'app-form-input-field',
  templateUrl: './form-input-field.component.html',
  styleUrls: ['./form-input-field.component.scss'],
  imports: [
    IonItem,
    IonInput,
    FormsModule,
    ReactiveFormsModule,
    UppercaseDirective,
  ],

  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => FormInputFieldComponent),
      multi: true,
    },
  ],
})
export class FormInputFieldComponent<T>
  implements ControlValueAccessor, AfterViewInit
{
  private readonly _injector = inject(Injector);

  readonly CONSTANTS = { ...VALIDATION_MESSAGE };
  inputBox = viewChild<IonInput>('inputBox');
  @Input() label = '';
  @Input() suffix = '';
  @Input() placeholder = '';
  @Input() required = false;
  @Input() hasRequiredSign = true;
  @Input() disabled = false;
  @Input() inputType = 'text';
  @Input() maxLength!: number;
  @Input() regexType = SpecialCharacters.NO_RESTRICTIONS;
  @Input() autoCapitalize = true;
  onChange: onChangeType = () => {};
  onTouch: onTouchType = () => {};
  value!: T;
  control!: FormControl;
  // eslint-disable-next-line @typescript-eslint/no-empty-function
  setDisabledStateFn: unknown = () => {};
  constructor(private commonUtils: CommonUtils) {}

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

  writeValue(text: T) {
    this.value = text;
  }

  setDisabledState(isDisabled: boolean): void {
    this.setDisabledStateFn = isDisabled;
  }

  onModelChange(e: T) {
    this.value = e;
    this.onChange(e);
  }

  preventSpecialCharacters($event: KeyboardEvent) {
    this.commonUtils.preventSpecialCharacters($event, this.regexType);
  }

  get hasError() {
    return (
      this.control?.invalid && (this.control?.dirty || this.control?.touched)
    );
  }

  focus() {
    this.inputBox()?.setFocus();
  }
}
