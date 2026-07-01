import { FormControl } from '@angular/forms';
import { codAmountValidator } from './non-zero-cod-value.validator';

describe('codAmountValidator', () => {
  it('should return { required: true } when value is empty string', () => {
    const control = new FormControl('');
    const result = codAmountValidator(control);
    expect(result).toEqual({ required: true });
  });

  it('should return { required: true } when value is null', () => {
    const control = new FormControl(null);
    const result = codAmountValidator(control);
    expect(result).toEqual({ required: true });
  });

  it('should return { required: true } when value is undefined', () => {
    const control = new FormControl(undefined);
    const result = codAmountValidator(control);
    expect(result).toEqual({ required: true });
  });

  it('should return { codAmountInvalid: true } when value is not a number', () => {
    const control = new FormControl('abc');
    const result = codAmountValidator(control);
    expect(result).toEqual({ codAmountInvalid: true });
  });

  it('should return { codAmountInvalid: true } when value is zero', () => {
    const control = new FormControl('0');
    const result = codAmountValidator(control);
    expect(result).toEqual({ codAmountInvalid: true });
  });

  it('should return { codAmountInvalid: true } when value is negative', () => {
    const control = new FormControl('-25');
    const result = codAmountValidator(control);
    expect(result).toEqual({ codAmountInvalid: true });
  });

  it('should return null for a valid positive numeric value (string input)', () => {
    const control = new FormControl('100.50');
    const result = codAmountValidator(control);
    expect(result).toBeNull();
  });

  it('should return null for a valid positive numeric value (number input)', () => {
    const control = new FormControl(75);
    const result = codAmountValidator(control);
    expect(result).toBeNull();
  });
});
