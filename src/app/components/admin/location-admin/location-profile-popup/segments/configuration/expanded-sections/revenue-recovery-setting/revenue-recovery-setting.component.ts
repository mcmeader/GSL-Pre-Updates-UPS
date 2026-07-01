import { Component, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  IonCol,
  IonRadio,
  IonRadioGroup,
  IonRow,
} from '@ionic/angular/standalone';
import { PackageSettingComponent } from './package-setting/package-setting.component';
import { PalletSettingComponent } from './pallet-setting/pallet-setting.component';
import {
  CONSTS,
  REV_RECOVERY_TYPE,
} from './revenue-recovery-setting.constants';

@Component({
  selector: 'app-revenue-recovery-setting',
  templateUrl: './revenue-recovery-setting.component.html',
  styleUrl: './revenue-recovery-setting.component.scss',
  imports: [
    FormsModule,
    IonCol,
    IonRadio,
    IonRadioGroup,
    IonRow,
    PackageSettingComponent,
    PalletSettingComponent,
    ReactiveFormsModule,
  ],
})
export class RevenueRecoverySettingComponent {
  readonly form = input.required<FormGroup>();
  readonly unit = input.required<'I' | 'M'>();

  readonly CONSTANTS = CONSTS;
  readonly TYPE = REV_RECOVERY_TYPE;

  get getPackageForm(): any {
    return this.form().get('revRecoveryPackage') as FormGroup;
  }

  get getPalletForm(): any {
    return this.form().get('revRecoveryPallet') as FormGroup;
  }
}
