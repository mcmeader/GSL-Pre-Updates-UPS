import { Component, inject, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { UnitConfigurationService } from '@services/common/unit-configuration/unit-configuration.service';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { CONSTS } from './pallet-setting.constants';

@Component({
  selector: 'app-pallet-setting',
  templateUrl: './pallet-setting.component.html',
  styleUrl: './pallet-setting.component.scss',
  imports: [
    FormsModule,
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ReactiveFormsModule,
  ],
})
export class PalletSettingComponent {
  private unitConfig = inject(UnitConfigurationService);

  readonly form = input.required<FormGroup>();
  readonly unit = input.required<'I' | 'M'>();

  readonly CONSTANTS = CONSTS;
  readonly REGEX = SpecialCharacters.DECIMAL_NUMBER;

  getUnit(val: string): any {
    return this.unitConfig.getUnitMappingByType(this.unit())[val];
  }
}
