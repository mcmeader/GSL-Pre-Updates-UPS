import type {
  AbstractControl,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

export function appDuplicatedValueValidator(
  receivedData: string[],
): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return receivedData.includes(control.value)
      ? { duplicatedValue: true }
      : null;
  };
}
