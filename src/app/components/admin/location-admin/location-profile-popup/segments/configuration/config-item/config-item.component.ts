import type { OnDestroy } from '@angular/core';
import { Component, inject, input, output } from '@angular/core';
import type { AbstractControl } from '@angular/forms';
import { FormsModule, NgControl, ReactiveFormsModule } from '@angular/forms';
import { MatTooltip } from '@angular/material/tooltip';
import { IonIcon } from '@ionic/angular/standalone';
import { FormControlBase } from '@shared/form/form-base';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { formNgConnector } from '@shared/form/form-ng-connector';
import { addIcons } from 'ionicons';
import * as allIcons from 'ionicons/icons';
import type { RequiredInputs } from './config-item.model';

@Component({
  selector: 'app-config-item',
  templateUrl: './config-item.component.html',
  styleUrl: './config-item.component.scss',
  imports: [
    FormCheckboxComponent,
    FormsModule,
    IonIcon,
    MatTooltip,
    ReactiveFormsModule,
  ],
})
export class ConfigItemComponent
  extends FormControlBase<boolean>
  implements OnDestroy
{
  private readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });

  readonly requiredInputs = input.required<RequiredInputs>();

  toggleExpand = output<boolean>();

  isExpanded = false;

  protected override get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
    addIcons(allIcons);
  }

  ngOnDestroy(): void {
    this.toggleExpand.emit(false);
  }

  updateValue($event: boolean): void {
    if ($event === false) {
      this.isExpanded = false;
      this.toggleExpand.emit(false);
    }
  }

  clickExpand(): void {
    this.isExpanded = !this.isExpanded;
    this.toggleExpand.emit(this.isExpanded);
  }
}
