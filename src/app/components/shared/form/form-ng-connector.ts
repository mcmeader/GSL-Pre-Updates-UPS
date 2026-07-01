import type { ControlValueAccessor, NgControl } from '@angular/forms';

export function formNgConnector(
  ngControl: NgControl | null,
  valueAccessor: ControlValueAccessor,
) {
  if (!ngControl) return;

  ngControl.valueAccessor = valueAccessor;

  queueMicrotask(() => {
    if (ngControl.valueAccessor !== valueAccessor) {
      ngControl.valueAccessor = valueAccessor;
    }
  });
}
