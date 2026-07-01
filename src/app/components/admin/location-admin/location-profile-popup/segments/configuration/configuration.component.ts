import type { OnInit } from '@angular/core';
import { Component, inject, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { CommonUtils } from '@utils/common/common.utils';
import { TABS } from '../../location-profile-popup.constants';
import { CONSTS } from '../group/group.constants';
import { ConfigItemComponent } from './config-item/config-item.component';
import type { ConfigObject } from './config-item/config-item.model';
import { SECTIONS, UNITS } from './configuration.constants';
import { CustomerLocationSettingComponent } from './expanded-sections/customer-location-setting/customer-location-setting.component';
import { CvisSmartEnabledSettingComponent } from './expanded-sections/cvis-smart-enabled-setting/cvis-smart-enabled-setting.component';
import { DefaultSortScheduleSettingComponent } from './expanded-sections/default-sort-schedule-setting/default-sort-schedule-setting.component';
import { EdiSettingComponent } from './expanded-sections/edi-setting/edi-setting.component';
import { FtpScanEventsSettingComponent } from './expanded-sections/ftp-scan-events-setting/ftp-scan-events-setting.component';
import { RevenueRecoverySettingComponent } from './expanded-sections/revenue-recovery-setting/revenue-recovery-setting.component';
import { TopSectionComponent } from './top-section/top-section.component';

@Component({
  selector: 'app-configuration',
  templateUrl: './configuration.component.html',
  styleUrls: ['./configuration.component.scss'],
  imports: [
    ConfigItemComponent,
    CustomerLocationSettingComponent,
    CvisSmartEnabledSettingComponent,
    DefaultSortScheduleSettingComponent,
    EdiSettingComponent,
    FormsModule,
    FtpScanEventsSettingComponent,
    IonCol,
    IonRow,
    ReactiveFormsModule,
    RevenueRecoverySettingComponent,
    TopSectionComponent,
  ],
})
export class ConfigurationComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);

  readonly form = input.required<FormGroup>();
  readonly unit = input.required<'I' | 'M'>();

  readonly CONSTANTS = CONSTS;
  readonly REGEX = SpecialCharacters.ALPHABET_NUMBER;
  readonly SECTIONS = SECTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly TABS = TABS;
  readonly UNITS = UNITS;

  initialValue!: FormGroup;

  ngOnInit(): void {
    this.initialValue = { ...this.form().getRawValue() };
  }

  getConfig(control: string): FormGroup {
    return this.form().get(control) as FormGroup;
  }

  getGslConfig(control: string): FormGroup {
    return this.form().get('gslConfigurations')?.get(control) as FormGroup;
  }

  getCustomerConfig(control: string): FormGroup {
    return this.form().get('customerConfigs')?.get(control) as FormGroup;
  }

  checkCvisSmartDisabled(item: ConfigObject): any {
    return (
      item.control === 'cvisSmartEnabled' &&
      this.form().get('externalSystems')?.get('collectShippers')?.value ===
        false
    );
  }

  get getPdws(): any {
    return this.form()
      .get('externalSystems')
      ?.get('pdwsTolerance') as FormGroup;
  }

  get getTopSectionDetails(): FormGroup {
    return this.form().get('topSection') as FormGroup;
  }
}
