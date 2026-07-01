import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Component, forwardRef, Input } from '@angular/core';
import {
  ControlValueAccessor,
  FormsModule,
  NG_VALUE_ACCESSOR,
} from '@angular/forms';
import { FormInputFieldComponent } from './form-input-field.component';

@Component({
  standalone: true,
  selector: 'app-form-input-field',
  template: '',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => MockFormInputFieldComponent),
      multi: true,
    },
  ],
})
export class MockFormInputFieldComponent implements ControlValueAccessor {
  @Input() label!: string;
  @Input() required!: boolean;
  @Input() maxLength!: number;
  @Input() regexType: any;

  writeValue(): void {}
  registerOnChange(): void {}
  registerOnTouched(): void {}
  setDisabledState(): void {}
}

describe('FormInputFieldComponent', () => {
  let component: FormInputFieldComponent<unknown>;
  let fixture: ComponentFixture<FormInputFieldComponent<unknown>>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        FormsModule,
        FormInputFieldComponent,
        MockFormInputFieldComponent,
      ],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          multi: true,
          useExisting: forwardRef(() => FormInputFieldComponent),
        },
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(FormInputFieldComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should check input', () => {
    component.writeValue('test');
    expect(component.value).toBe('test');
  });
  it('should call onModelChange method and check modal value', () => {
    const spy = spyOn(component, 'onChange');
    component.onModelChange('test1');
    expect(component.value).toBe('test1');
    expect(spy).toHaveBeenCalled();
  });
  it('should call registerOnChange method and check onChange value', () => {
    const mockFn = () => {
      return 'tested';
    };
    component.registerOnChange(mockFn);
    expect(component.onChange).toBe(mockFn);
  });
  it('should call registerOnTouched method and check onChange value', () => {
    const mockFn = () => {
      return 'tested';
    };
    component.registerOnTouched(mockFn);
    expect(component.onTouch).toBe(mockFn);
  });
});
