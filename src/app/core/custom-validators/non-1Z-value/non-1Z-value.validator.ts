import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function non1ZValueValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    return control?.value?.length > 2 && !control?.value?.startsWith('1Z')
      ? { non1ZValue: true }
      : null;
  };
}
