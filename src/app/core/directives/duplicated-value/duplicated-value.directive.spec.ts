import { FormControl } from '@angular/forms';
import { DuplicatedValueValidatorDirective } from './duplicated-value.directive';

describe('DuplicatedValueValidatorDirective', () => {
  let directive: DuplicatedValueValidatorDirective;

  beforeEach(() => {
    directive = new DuplicatedValueValidatorDirective();
  });

  describe('duplicatedValueValidator()', () => {
    it('should return error if value is duplicated', () => {
      const validatorFn = directive.duplicatedValueValidator(['abc', 'xyz']);
      const control = new FormControl('abc');

      const result = validatorFn(control);

      expect(result).toEqual({ duplicatedValue: true });
    });

    it('should return null if value is not duplicated', () => {
      const validatorFn = directive.duplicatedValueValidator(['abc', 'xyz']);
      const control = new FormControl('123');

      const result = validatorFn(control);

      expect(result).toBeNull();
    });

    it('should return null for empty receivedData', () => {
      const validatorFn = directive.duplicatedValueValidator([]);
      const control = new FormControl('abc');

      const result = validatorFn(control);

      expect(result).toBeNull();
    });
  });

  describe('validate()', () => {
    it('should call duplicatedValueValidator when receivedData is provided', () => {
      directive.receivedData = ['foo', 'bar'];
      const control = new FormControl('bar');

      const result = directive.validate(control);

      expect(result).toEqual({ duplicatedValue: true });
    });

    it('should return null when receivedData is not set', () => {
      directive.receivedData = [];
      const control = new FormControl('anything');

      const result = directive.validate(control);

      expect(result).toBeNull();
    });
  });
});
