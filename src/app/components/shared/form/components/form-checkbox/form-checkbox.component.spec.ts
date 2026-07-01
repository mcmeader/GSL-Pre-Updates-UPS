import { forwardRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NG_VALUE_ACCESSOR } from '@angular/forms';
import { FormCheckboxComponent } from './form-checkbox.component';

describe('FormCheckboxComponent', () => {
  let component: FormCheckboxComponent;
  let fixture: ComponentFixture<FormCheckboxComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [FormCheckboxComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: NG_VALUE_ACCESSOR,
          useExisting: forwardRef(() => FormCheckboxComponent),
          multi: true,
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(FormCheckboxComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize with default values', () => {
    expect(component.label).toBe('');
    expect(component.customClass).toBe('');
    expect(component.isDisabled).toBeFalse();
    expect(component.checked).toBeFalse();
  });

  it('should call registerOnChange and store the function', () => {
    const fn = jasmine.createSpy('onChange');
    component.registerOnChange(fn);
    component.onChange(true);
    expect(fn).toHaveBeenCalledWith(true);
  });

  it('should call registerOnTouched and store the function', () => {
    const fn = jasmine.createSpy('onTouch');
    component.registerOnTouched(fn);
    component.onTouch();
    expect(fn).toHaveBeenCalled();
  });

  it('should update checked when writeValue is called', () => {
    component.writeValue(true);
    expect(component.checked).toBeTrue();

    component.writeValue(false);
    expect(component.checked).toBeFalse();
  });

  it('should emit valueChanged and call onChange when onModelChange is triggered', () => {
    spyOn(component.valueChanged, 'emit');
    const onChangeSpy = jasmine.createSpy('onChange');
    component.onChange = onChangeSpy;

    component.onModelChange(true);

    expect(component.checked).toBeTrue();
    expect(component.valueChanged.emit).toHaveBeenCalledWith(true);
    expect(onChangeSpy).toHaveBeenCalledWith(true);
  });

  it('should handle onModelChange with false correctly', () => {
    spyOn(component.valueChanged, 'emit');
    component.onModelChange(false);
    expect(component.checked).toBeFalse();
    expect(component.valueChanged.emit).toHaveBeenCalledWith(false);
  });

  it('should allow disabling the checkbox via isDisabled input', () => {
    component.isDisabled = true;
    fixture.detectChanges();
    expect(component.isDisabled).toBeTrue();
  });
});
