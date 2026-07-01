import { Directive, HostListener } from '@angular/core';
import type { InputCustomEvent } from '@ionic/angular';

@Directive({
  selector: '[appTimeInput]',
})
export class TimeInputDirective {
  @HostListener('ionInput', ['$event'])
  onIonInput(ev: Event): void {
    const e = ev as InputCustomEvent;
    const current = (e.detail?.value ?? '').toString();

    let digits = current.replace(/\D/g, '').slice(0, 4);
    if (digits.length >= 3) {
      digits = digits.slice(0, 2) + ':' + digits.slice(2);
    }

    (e.target as HTMLIonInputElement).value = digits;
  }
}
