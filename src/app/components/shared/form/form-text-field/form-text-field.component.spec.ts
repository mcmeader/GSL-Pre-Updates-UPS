import { NO_ERRORS_SCHEMA, forwardRef } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl, FormGroup, NG_VALUE_ACCESSOR } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { CommonUtils } from '@utils/common/common.utils';
import type { MockedObject } from 'vitest';
import { FormTextFieldComponent } from './form-text-field.component';
describe('FormTextFieldComponent', () => {
  let component: FormTextFieldComponent<string>;
  let fixture: ComponentFixture<FormTextFieldComponent<string>>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [FormTextFieldComponent],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: forwardRef(() => FormTextFieldComponent),
        },
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(FormTextFieldComponent<string>);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    fixture.debugElement.injector.get(NG_VALUE_ACCESSOR);
    component.form = new FormGroup({
      controlName: new FormControl(''),
    });
    component.control = 'controlName';
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should check text field value', () => {
    component.writeValue('Test');
    expect(component.form().get(component.control())?.value).toBe('Test');
  });
  it('should call registerOnChange method and check onChange value', () => {
    const mockFn = () => {
      return '';
    };
    component.registerOnChange(mockFn);
    expect(component.onChange).toBe(mockFn);
  });
  it('should call registerOnTouched method and check onChange value', () => {
    const mockFn = () => {
      return '';
    };
    component.registerOnTouched(mockFn);
    expect(component.onTouch).toBe(mockFn);
  });
  describe('preventSpecialCharacters', () => {
    it('should call common prevent special chars function', () => {
      const spy = vi.spyOn(commonUtilSpy, 'preventSpecialCharacters');
      component.preventSpecialCharacters({
        keyCode: '65',
      } as unknown as KeyboardEvent);
      expect(spy).toHaveBeenCalledWith(
        { keyCode: '65' } as unknown as KeyboardEvent,
        SpecialCharacters.NO_RESTRICTIONS,
      );
    });
  });
  it('should set disabled state', () => {
    component.setDisabledState(true);
    expect(component.setDisabledStateFn).toBeTruthy();
  });
});
