import { Directive } from '@angular/core';
import {
  Validators,
  type AbstractControl,
  type ControlValueAccessor,
} from '@angular/forms';

@Directive()
export abstract class FormControlBase<T> implements ControlValueAccessor {
  protected _value: T | null = null;
  protected _disabled = false;

  protected onChange: (value: T | null) => void = () => {};
  protected onTouched: () => void = () => {};
  protected abstract get control(): AbstractControl | null;

  get value(): T | null {
    return this._value;
  }

  get disabled(): boolean {
    return this._disabled;
  }

  writeValue(value: T | null): void {
    this._value = value;
  }

  registerOnChange(fn: (value: T | null) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this._disabled = isDisabled;
  }

  protected setValue(value: T | null): void {
    this._value = value;
    this.onChange(value);
  }

  protected markTouched(): void {
    this.onTouched();
  }

  protected hasError(code: string): boolean {
    return !!this.control?.hasError(code);
  }

  hasErrors(): boolean {
    return (
      !!this.control?.errors && (this.control.dirty || this.control.touched)
    );
  }

  isRequired() {
    return this.control?.hasValidator(Validators.required) ?? false;
  }
}
