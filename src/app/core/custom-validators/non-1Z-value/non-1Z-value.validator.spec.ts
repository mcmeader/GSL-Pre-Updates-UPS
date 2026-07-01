import { FormControl } from '@angular/forms';
import { non1ZValueValidator } from './non-1Z-value.validator';

describe('non1ZValueValidator', () => {
  const validatorFn = non1ZValueValidator();

  it('should return null when value starts with "1Z"', () => {
    const control = new FormControl('1Z12345');
    const result = validatorFn(control);
    expect(result).toBeNull();
  });

  it('should return null when value length is 2 or less', () => {
    const control = new FormControl('1Z');
    const result = validatorFn(control);
    expect(result).toBeNull();
  });

  it('should return non1ZValue error when value is longer than 2 and does not start with "1Z"', () => {
    const control = new FormControl('AB12345');
    const result = validatorFn(control);
    expect(result).toEqual({ non1ZValue: true });
  });

  it('should return null for empty or null values', () => {
    const emptyControl = new FormControl('');
    const nullControl = new FormControl(null);
    expect(validatorFn(emptyControl)).toBeNull();
    expect(validatorFn(nullControl)).toBeNull();
  });

  it('should handle lowercase "1z" as invalid (case-sensitive check)', () => {
    const control = new FormControl('1z12345');
    const result = validatorFn(control);
    expect(result).toEqual({ non1ZValue: true });
  });
});
