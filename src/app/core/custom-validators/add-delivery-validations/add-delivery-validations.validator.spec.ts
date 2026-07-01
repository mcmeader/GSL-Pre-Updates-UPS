import { FormControl } from '@angular/forms';
import { consigneeValidator } from './add-delivery-validations.validator';

describe('consigneeValidator', () => {
  const maxLength = 5;
  const regex = /^[A-Za-z]+$/;
  const validatorFn = consigneeValidator(maxLength, regex);

  it('should return null for valid input', () => {
    const control = new FormControl('Alice');
    const result = validatorFn(control);
    expect(result).toBeNull();
  });

  it('should return maxLengthExceeded error when value is too long', () => {
    const control = new FormControl('Alexandra');
    const result = validatorFn(control);
    expect(result).toEqual({ maxLengthExceeded: true });
  });

  it('should return invalidCharacters error when value contains invalid chars', () => {
    const control = new FormControl('123');
    const result = validatorFn(control);
    expect(result).toEqual({ invalidCharacters: true });
  });

  it('should return both errors when value is too long and has invalid chars', () => {
    const control = new FormControl('John12345');
    const result = validatorFn(control);
    expect(result).toEqual({
      maxLengthExceeded: true,
      invalidCharacters: true,
    });
  });

  it('should return null when value is empty or null', () => {
    const control1 = new FormControl('');
    const control2 = new FormControl(null);
    expect(validatorFn(control1)).toBeNull();
    expect(validatorFn(control2)).toBeNull();
  });
});
