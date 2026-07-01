import { Injectable } from '@angular/core';
import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

@Injectable({
  providedIn: 'root',
})
export class TrackingNumberValidatorUtil {
  isValidTrackNo(controlName: string): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }

      let count = 0;
      const chars = value.split('');

      for (let i = 1; i < chars.length; i++) {
        if (chars[i] === chars[i - 1]) {
          count++;
          if (count === 9) {
            return null; // Valid case, no error
          }
        } else {
          count = 0;
        }
      }

      return { invalidTrackNo: true }; // Invalid case, error
    };
  }
}
