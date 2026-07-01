import {
  Directive,
  ElementRef,
  forwardRef,
  Host,
  inject,
  Renderer2,
} from '@angular/core';
import type { ControlValueAccessor } from '@angular/forms';
import { NG_VALUE_ACCESSOR } from '@angular/forms';

@Directive({
  selector: '[appUppercase]',
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => UppercaseDirective),
      multi: true,
    },
  ],
})
export class UppercaseDirective implements ControlValueAccessor {
  private _el = inject(ElementRef, { self: true });
  private _renderer = inject(Renderer2);
  _onChange!: (_: any) => void;
  _touched!: () => void;
  @Host()
  onKeyDown(evt: KeyboardEvent) {
    const value = this._el.nativeElement.value.toUpperCase();
    //Re-render the component to make sure all the new values on captured on each changed character!
    this._renderer.setProperty(this._el.nativeElement, 'value', value);
    this._onChange(value);
    //Prevent default of the key since we are manually controlling it to change all inputted characters to uppercase
    evt.preventDefault();
  }

  setDisabledState(isDisabled: boolean): void {
    this._renderer.setProperty(this._el.nativeElement, 'disabled', isDisabled);
  }

  writeValue(value: any): void {
    this._renderer.setProperty(this._el.nativeElement, 'value', value);
  }

  registerOnChange(fn: (_: any) => void): void {
    this._onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this._touched = fn;
  }
}
