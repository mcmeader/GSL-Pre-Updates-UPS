import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appTimeInput]',
})
export class TimeInputDirective {
  constructor(private el: ElementRef) {}

  @HostListener('input', ['$event']) onInputChange(): void {
    let inputValue: string = this.el.nativeElement.value.replace(/\D/g, '');

    if (inputValue.length > 4) {
      inputValue = inputValue.substring(0, 4);
    }

    if (inputValue.length >= 3) {
      inputValue = inputValue.substring(0, 2) + ':' + inputValue.substring(2);
    }

    this.el.nativeElement.value = inputValue;
  }
}
