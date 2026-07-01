import { FormControl } from '@angular/forms';
import { nonCanadianPostalValidator } from './non-canadian-postal.validator';

describe('nonCanadianPostalValidator', () => {
  // Canadian postal code regex should be tested only when countryCode === 'CA'
  const validatorForCA = nonCanadianPostalValidator('CA');
  const validatorForUS = nonCanadianPostalValidator('US');

  it('should return null for a valid Canadian postal code', () => {
    const control = new FormControl('K1A 0B1');
    const result = validatorForCA(control);
    expect(result).toBeNull();
  });

  it('should return nonCanadianPostal error for an invalid Canadian postal code', () => {
    const control = new FormControl('12345');
    const result = validatorForCA(control);
    expect(result).toEqual({ nonCanadianPostal: true });
  });

  it('should return null for non-Canadian country even if postal code is invalid', () => {
    const control = new FormControl('12345');
    const result = validatorForUS(control);
    expect(result).toBeNull();
  });

  it('should return null when control value is empty or null', () => {
    const emptyControl = new FormControl('');
    const nullControl = new FormControl(null);
    expect(validatorForCA(emptyControl)).toBeNull();
    expect(validatorForCA(nullControl)).toBeNull();
  });

  it('should accept lowercase valid Canadian postal codes', () => {
    const control = new FormControl('k1a0b1');
    const result = validatorForCA(control);
    expect(result).toBeNull();
  });

  it('should reject invalid pattern that looks close but not valid', () => {
    const control = new FormControl('Z1A 0B1'); // Z is not a valid first letter
    const result = validatorForCA(control);
    expect(result).toEqual({ nonCanadianPostal: true });
  });
});
