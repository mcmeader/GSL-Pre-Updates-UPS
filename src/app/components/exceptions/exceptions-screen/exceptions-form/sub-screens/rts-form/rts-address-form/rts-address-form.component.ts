import { Component, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { DropdownPosition } from 'src/app/components/shared/form/components/form-select/form-select.constants';
import { SpecialCharacters } from 'src/app/core/enums/special-characters.enum';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { COMMON_CONSTS } from '../../../../shared/common-constants.constants';
import { RTS_FORM_LABEL } from './rts-address-form.constants';

@Component({
  selector: 'app-rts-address-form',
  templateUrl: './rts-address-form.component.html',
  styleUrls: ['./rts-address-form.component.scss'],
  standalone: false,
})
export class RtsAddressFormComponent {
  @Input() rtsFormGroup!: FormGroup;
  @Input() availableCountries!: IOption[];
  @Input() formTitle = '';
  @Input() disableFields = false;

  readonly SpecialCharacters = SpecialCharacters;
  readonly DropdownPosition = DropdownPosition;
  readonly CONSTANTS = {
    ...RTS_FORM_LABEL,
    ...COMMON_CONSTS,
  };

  constructor(public commonUtils: CommonUtils) {}
}
