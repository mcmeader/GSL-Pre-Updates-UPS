import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatTooltipModule } from '@angular/material/tooltip';
import {
  IonButton,
  IonButtons,
  IonCard,
  IonCol,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonRow,
  IonSegment,
  IonSegmentButton,
} from '@ionic/angular/standalone';
import { NgSelectModule } from '@ng-select/ng-select';
import { SharedModule } from '../shared/shared.module';
import { AdminSearchComponent } from './admin-search/admin-search.component';
import { AdminRoutingModule } from './admin.routing.module';
import { LocationAdminComponent } from './location-admin/location-admin.component';
import { LocationProfilePopupComponent } from './location-admin/location-profile-popup/location-profile-popup.component';
import { ConfigItemComponent } from './location-admin/location-profile-popup/segments/configuration/config-item/config-item.component';
import { ConfigurationComponent } from './location-admin/location-profile-popup/segments/configuration/configuration.component';
import { CustomerLocationSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/customer-location-setting/customer-location-setting.component';
import { CvisSmartEnabledSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/cvis-smart-enabled-setting/cvis-smart-enabled-setting.component';
import { DefaultSortScheduleSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/default-sort-schedule-setting/default-sort-schedule-setting.component';
import { EdiSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/edi-setting/edi-setting.component';
import { FtpScanEventsSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/ftp-scan-events-setting/ftp-scan-events-setting.component';
import { PackageSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/revenue-recovery-setting/package-setting/package-setting.component';
import { PalletSettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/revenue-recovery-setting/pallet-setting/pallet-setting.component';
import { RevenueRecoverySettingComponent } from './location-admin/location-profile-popup/segments/configuration/expanded-sections/revenue-recovery-setting/revenue-recovery-setting.component';
import { TopSectionComponent } from './location-admin/location-profile-popup/segments/configuration/top-section/top-section.component';
import { GroupComponent } from './location-admin/location-profile-popup/segments/group/group.component';
import { LocationFormComponent } from './location-admin/location-profile-popup/segments/location-form/location-form.component';
import { AddGroupComponent } from './location-group/add-group/add-group.component';
import { LinkedSitesComponent } from './location-group/linked-sites/linked-sites.component';
import { LocationGroupComponent } from './location-group/location-group.component';
import { UserAdminComponent } from './user-admin/user-admin.component';
import { DeviceAdminComponent } from './device-admin/device-admin.component';
import { AddDeviceComponent } from './device-admin/add-device/add-device.component';
import { DeleteDeviceComponent } from './device-admin/delete-device/delete-device.component';

@NgModule({
  declarations: [
    UserAdminComponent,
    DeviceAdminComponent,

    LocationAdminComponent,
    LocationGroupComponent,
    LocationProfilePopupComponent,
    LocationFormComponent,
    GroupComponent,
    ConfigurationComponent,
    LinkedSitesComponent,
    AddGroupComponent,
    AdminSearchComponent,
    ConfigItemComponent,
    DefaultSortScheduleSettingComponent,
    CustomerLocationSettingComponent,
    CvisSmartEnabledSettingComponent,
    EdiSettingComponent,
    FtpScanEventsSettingComponent,
    RevenueRecoverySettingComponent,
    PackageSettingComponent,
    PalletSettingComponent,
    TopSectionComponent,
    AddDeviceComponent,
    DeleteDeviceComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    MatSortModule,
    MatTableModule,
    MatCheckboxModule,
    MatTooltipModule,
    AdminRoutingModule,
    MatIconModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    NgSelectModule,
    IonCard,
    IonRow,
    IonSegment,
    IonSegmentButton,
    IonLabel,
    IonCol,
    IonItem,
    IonInput,
    IonButtons,
    IonButton,
    IonIcon,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class AdminModule {}
