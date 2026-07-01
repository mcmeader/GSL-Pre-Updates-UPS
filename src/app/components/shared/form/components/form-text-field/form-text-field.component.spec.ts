import { DestroyRef, forwardRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  FormControl,
  FormGroup,
  NG_VALUE_ACCESSOR,
  Validators,
} from '@angular/forms';
import { SpecialCharacters } from 'src/app/core/enums';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { FormTextFieldComponent } from './form-text-field.component';

describe('FormTextFieldComponent', () => {
  let component: FormTextFieldComponent<string>;
  let fixture: ComponentFixture<FormTextFieldComponent<string>>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormTextFieldComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DestroyRef,
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: forwardRef(() => FormTextFieldComponent),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj('CommonUtils', [
            'preventSpecialCharacters',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormTextFieldComponent<string>);
    component = fixture.componentInstance;
    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    fixture.debugElement.injector.get(NG_VALUE_ACCESSOR);
    component.labelText = 'test';
    component.maxLength = 10;
    component.minLength = 1;
    component.control = 'field';
  });

  function setForm(validator?: any, initialValue = '') {
    component.form = new FormGroup({
      field: new FormControl(initialValue, validator),
    });
    fixture.detectChanges();
  }

  it('should create', () => {
    setForm();
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should set required = true if validator includes required', () => {
      setForm(Validators.required);

      component.hasRequiredSign = true;

      component.ngOnInit();

      expect(component.required).toBeTrue();
    });

    it('should set required = false if no required validator', () => {
      setForm(Validators.minLength(3));

      component.hasRequiredSign = true;

      component.ngOnInit();

      expect(component.required).toBeFalse();
    });

    it('should set required = false if hasRequiredSign = false even with required validator', () => {
      setForm(Validators.required);

      component.hasRequiredSign = false;

      component.ngOnInit();

      expect(component.required).toBeFalse();
    });
  });

  describe('trimValues', () => {
    let mockNativeInput: HTMLInputElement;

    beforeEach(() => {
      mockNativeInput = document.createElement('input');
      mockNativeInput.selectionStart = 0;
      mockNativeInput.selectionEnd = 5;
    });

    function createIonInputEvent() {
      return {
        target: {
          getInputElement: () => Promise.resolve(mockNativeInput),
        },
      };
    }

    it('should trim value when autoTrim = true', async () => {
      component.autoTrim = true;
      setForm(undefined, '  text ');

      const control = component.form.get('field')!;
      control.setValue('  newValue  ');

      await component.trimValues(createIonInputEvent());

      expect(control.value).toBe('newValue');
    });

    it('should not trim value when autoTrim = false', async () => {
      component.autoTrim = false;
      setForm(undefined, ' test ');

      const control = component.form.get('field')!;
      control.setValue('  newValue  ');

      await component.trimValues(createIonInputEvent());

      expect(control.value).toBe('  newValue  ');
    });
  });

  describe('writeValue', () => {
    it('should write value to form control', () => {
      setForm();

      component.writeValue('hello');

      expect(component.form.get('field')?.value).toBe('hello');
    });
  });

  describe('registerOnChange', () => {
    it('should register onChange function', () => {
      const fn = jasmine.createSpy('onChange');
      component.registerOnChange(fn);

      expect(component.onChange).toBe(fn);
    });
  });

  describe('registerOnTouched', () => {
    it('should register onTouched function', () => {
      const fn = jasmine.createSpy('onTouch');
      component.registerOnTouched(fn);

      expect(component.onTouch).toBe(fn);
    });
  });

  describe('setDisabledState', () => {
    it('should set disabled state function', () => {
      component.setDisabledState(true);
      expect(component.setDisabledStateFn).toBeTrue();
    });
  });

  describe('preventSpecialCharacters', () => {
    it('should call CommonUtils.preventSpecialCharacters', () => {
      setForm();

      const event = new KeyboardEvent('keydown', { key: '#' });

      component.regexType = SpecialCharacters.NO_RESTRICTIONS;
      component.preventSpecialCharacters(event);

      expect(commonUtilsSpy.preventSpecialCharacters).toHaveBeenCalledWith(
        event,
        SpecialCharacters.NO_RESTRICTIONS,
      );
    });
  });
});
