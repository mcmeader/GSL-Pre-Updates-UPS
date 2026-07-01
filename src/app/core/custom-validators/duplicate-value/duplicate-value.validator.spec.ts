import { FormControl } from '@angular/forms';
import { appDuplicatedValueValidator } from './duplicate-value.validator';

describe('appDuplicatedValueValidator', () => {
  const existingValues = ['Alice', 'Bob', 'Charlie'];
  const validatorFn = appDuplicatedValueValidator(existingValues);

  it('should return null when value is not duplicated', () => {
    const control = new FormControl('David');
    const result = validatorFn(control);
    expect(result).toBeNull();
  });

  it('should return duplicatedValue error when value already exists', () => {
    const control = new FormControl('Alice');
    const result = validatorFn(control);
    expect(result).toEqual({ duplicatedValue: true });
  });

  it('should return null when control value is null or empty string', () => {
    const nullControl = new FormControl(null);
    const emptyControl = new FormControl('');
    expect(validatorFn(nullControl)).toBeNull();
    expect(validatorFn(emptyControl)).toBeNull();
  });

  it('should handle case sensitivity correctly (exact match only)', () => {
    const control = new FormControl('alice'); // lowercase version
    const result = validatorFn(control);
    expect(result).toBeNull(); // 'alice' !== 'Alice'
  });

  it('should update validation if validator is recreated with new data', () => {
    const newValidatorFn = appDuplicatedValueValidator(['Eve']);
    const control = new FormControl('Eve');
    const result = newValidatorFn(control);
    expect(result).toEqual({ duplicatedValue: true });
  });
});
