import { Component, inject, input, output } from '@angular/core';
import type { AbstractControl } from '@angular/forms';
import { FormsModule, NgControl } from '@angular/forms';
import { IonCheckbox, IonLabel } from '@ionic/angular/standalone';
import { FormControlBase } from '../form-base';
import { formNgConnector } from '../form-ng-connector';

@Component({
  selector: 'app-form-checkbox',
  templateUrl: './form-checkbox.component.html',
  styleUrls: ['./form-checkbox.component.scss'],
  imports: [IonCheckbox, FormsModule, IonLabel],
})
export class FormCheckboxComponent extends FormControlBase<boolean> {
  readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });

  readonly isDisabled = input.required<boolean>();
  readonly label = input.required<string>();

  valueChanged = output<boolean>();

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
  }

  protected override get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  onCheckboxChange(event: any): void {
    this.setValue(event.detail?.checked ?? false);
    this.valueChanged.emit(event.detail?.checked ?? false);
  }
}
