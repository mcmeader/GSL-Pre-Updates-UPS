import {
  Component,
  OnInit,
  booleanAttribute,
  inject,
  input,
  output,
} from '@angular/core';
import { AbstractControl, FormsModule, NgControl } from '@angular/forms';
import { MatTooltipModule } from '@angular/material/tooltip';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonIcon } from '@ionic/angular/standalone';
import { NgSelectModule } from '@ng-select/ng-select';
import { STATUS_OPTIONS, VALIDATION_MESSAGE } from '@shared/shared-constants';
import { CommonUtils } from '@utils/common/common.utils';
import { FormControlBase } from '../form-base';
import { formNgConnector } from '../form-ng-connector';
import { DropdownPosition } from './form-select.constants';
import { IOption, RequiredInputs } from './form-select.model';

@Component({
  selector: 'app-form-select',
  templateUrl: './form-select.component.html',
  styleUrls: ['./form-select.component.scss'],
  imports: [IonIcon, NgSelectModule, FormsModule, MatTooltipModule],
})
export class FormSelectComponent
  extends FormControlBase<string | null>
  implements OnInit
{
  readonly ngControl = inject(NgControl, {
    self: true,
    optional: true,
  });
  private readonly _commonUtils = inject(CommonUtils);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly customClass = input('');
  readonly dropdownPosition = input<DropdownPosition>(DropdownPosition.AUTO);
  readonly hasAltHeight = input(false);
  readonly hasSmallSelect = input(false);
  readonly hasTooltip = input(false);
  readonly disabledInput = input(false, {
    alias: 'disabled',
    transform: booleanAttribute,
  });
  readonly isAppendToBody = input(false);
  readonly isSearchable = input(true);
  readonly placeholder = input('');
  readonly required = input(false);
  readonly tooltipText = input('');

  readonly update = output<string>();

  readonly CONSTANTS = { ...VALIDATION_MESSAGE };
  readonly IMAGE_OPTIONS = STATUS_OPTIONS;

  hasIcons = false;

  readonly trackByValue = (_: number, item: IOption) => item?.label;

  ngOnInit(): void {
    this.hasIcons = this.requiredInputs().options?.some(
      (value) =>
        value.label === STATUS_OPTIONS.ACTIVE ||
        value.value === STATUS_OPTIONS.ACTIVE ||
        value.label === STATUS_OPTIONS.DEACTIVATED ||
        value.value === STATUS_OPTIONS.DEACTIVATED,
    );
  }

  customSearchFn(term: string, item: string): any {
    return item.toLowerCase().includes(term?.toLowerCase());
  }

  allowAlphaNumericOnly($event: KeyboardEvent): void {
    this._commonUtils.preventSpecialCharacters(
      $event,
      SpecialCharacters.ALPHABET_NUMBER,
    );
  }

  constructor() {
    super();
    formNgConnector(this.ngControl, this);
  }

  protected override get control(): AbstractControl | null {
    return this.ngControl?.control ?? null;
  }

  override get disabled(): boolean {
    return this.disabledInput() || super.disabled;
  }

  onSelectionChange(value: string): void {
    this.setValue(value);
  }

  onBlur(): void {
    this.markTouched();
  }
}
