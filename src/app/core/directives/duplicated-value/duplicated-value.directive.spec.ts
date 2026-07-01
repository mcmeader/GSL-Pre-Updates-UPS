import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AbstractControl, FormControl, NG_VALIDATORS } from '@angular/forms';
import { DuplicatedValueValidatorDirective } from './duplicated-value.directive';

describe('DuplicatedValueValidatorDirective', () => {
  let directive: DuplicatedValueValidatorDirective;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DuplicatedValueValidatorDirective],
      providers: [
        {
          provide: NG_VALIDATORS,
          useExisting: DuplicatedValueValidatorDirective,
          multi: true,
        },
        DuplicatedValueValidatorDirective,
      ],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
    }).compileComponents();
    directive = TestBed.inject(DuplicatedValueValidatorDirective);
    directive.receivedData = ['12345', '98765'];
  });

  describe('validate', () => {
    it('should validate the value', () => {
      const value: AbstractControl = new FormControl('12345');
      const result = directive.validate(value);
      expect(result).toEqual({ duplicatedValue: true });
    });
  });
});
