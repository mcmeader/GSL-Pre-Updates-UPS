import { Component, inject, input, viewChild } from '@angular/core';
import { AbstractControl, NgControl } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonInput } from '@ionic/angular/standalone';
import { VALIDATION_MESSAGE } from '@shared/shared-constants';
import { CommonUtils } from '@utils/common/common.utils';
import { FormControlBase } from '../form-base';
import { formNgConnector } from '../form-ng-connector';
import { RequiredInputs } from './form-text-field.model';

@Component({
  selector: 'app-form-text-field',
  templateUrl: './form-text-field.component.html',
  styleUrls: ['./form-text-field.component.scss'],
})
export class FormTextFieldComponent extends FormControlBase<string> {
  readonly commonUtils = inject(CommonUtils);
  private readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly autoCapitalizeCharacters = input(false);
  readonly hasRequiredSign = input(false);
  readonly placeholderText = input('');
  readonly readonly = input(false);
  readonly regexType = input(SpecialCharacters.NO_RESTRICTIONS);
  readonly suffix = input('');
  readonly type = input('text');
  readonly pasteRegexType = input('none');

  inputBox = viewChild<IonInput>('inputBox');

  readonly ERROR_CONSTANTS = VALIDATION_MESSAGE;

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
  }

  protected override get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  focus(): void {
    this.inputBox()?.setFocus();
  }

  onBlur(): void {
    this.markTouched();
  }

  onInput(ev: Event): void {
    const input = ev.target as HTMLIonInputElement;
    let v = (input?.value ?? '').toString();

    if (this.autoCapitalizeCharacters()) {
      const upper = v.toUpperCase();
      if (upper !== v) {
        input.value = upper;
      }
      v = upper;
    }

    this.setValue(v);
  }

  preventSpecialCharacters($event: KeyboardEvent): void {
    this.commonUtils.preventSpecialCharacters($event, this.regexType());
  }
}
