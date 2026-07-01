import { Directive, TemplateRef, inject } from '@angular/core';

@Directive({
  selector: '[appTemplateMarker]',
})
export class TemplateMarkerDirective {
  templateRef = inject<TemplateRef<unknown>>(TemplateRef);

  constructor() {}
}
