import { Directive, input } from '@angular/core';
import type {
  AbstractControl,
  ValidationErrors,
  Validator,
  ValidatorFn,
} from '@angular/forms';
import { NG_VALIDATORS } from '@angular/forms';

@Directive({
  selector: '[appDuplicatedValueValidator]',
  providers: [
    {
      provide: NG_VALIDATORS,
      useExisting: DuplicatedValueValidatorDirective,
      multi: true,
    },
  ],
})
export class DuplicatedValueValidatorDirective implements Validator {
  readonly receivedData = input<string[]>([], {
    alias: 'appDuplicatedValueValidator',
  });

  validate(control: AbstractControl): ValidationErrors | null {
    const receivedData = this.receivedData();
    return receivedData
      ? this.duplicatedValueValidator(receivedData)(control)
      : null;
  }

  duplicatedValueValidator(receivedData: string[]): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      return receivedData.includes(control.value)
        ? { duplicatedValue: true }
        : null;
    };
  }
}
