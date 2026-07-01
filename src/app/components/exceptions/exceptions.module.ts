import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatChipsModule } from '@angular/material/chips';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatTableModule } from '@angular/material/table';
import { MatTooltip } from '@angular/material/tooltip';
import {
  IonButton,
  IonCard,
  IonCol,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonRadio,
  IonRadioGroup,
  IonRow,
  IonText,
  IonTextarea,
} from '@ionic/angular/standalone';
import { SharedModule } from '../shared/shared.module';
import { BuildingScanComponent } from './building-scan/building-scan.component';
import { ExceptionsFormComponent } from './exceptions-screen/exceptions-form/exceptions-form.component';
import { AdditionalInfoFormComponent } from './exceptions-screen/exceptions-form/sub-screens/additional-info-form/additional-info-form.component';
import { EnterServiceLevelComponent } from './exceptions-screen/exceptions-form/sub-screens/exception-entry/components/enter-selected-service-level/enter-service-level.component';
import { EnterShipperComponent } from './exceptions-screen/exceptions-form/sub-screens/exception-entry/components/enter-shipper/enter-shipper.component';
import { EnterTrackingNumberComponent } from './exceptions-screen/exceptions-form/sub-screens/exception-entry/components/enter-tracking-number/enter-tracking-number.component';
import { ExceptionEntryComponent } from './exceptions-screen/exceptions-form/sub-screens/exception-entry/exception-entry.component';
import { ExceptionSummaryComponent } from './exceptions-screen/exceptions-form/sub-screens/exception-summary/exception-summary.component';
import { PrintLabelPopoverComponent } from './exceptions-screen/exceptions-form/sub-screens/exception-summary/print-label-popover/print-label-popover.component';
import { RtsAddressFormComponent } from './exceptions-screen/exceptions-form/sub-screens/rts-form/rts-address-form/rts-address-form.component';
import { RtsFormComponent } from './exceptions-screen/exceptions-form/sub-screens/rts-form/rts-form.component';
import { ExceptionsComponent } from './exceptions-screen/exceptions.component';
import { RecentExceptionsTableComponent } from './exceptions-screen/recent-exceptions-table/recent-exceptions-table.component';
import { EntryErrorsComponent } from './exceptions-screen/shared/entry-errors/entry-errors.component';
import { ExceptionsRoutingModule } from './exceptions.routing.module';
import { InterceptsComponent } from './intercepts/intercepts.component';
import { TableInterceptDropdownComponent } from './intercepts/table-intercept-dropdown/table-intercept-dropdown.component';
import { PrintShippingLabelComponent } from './print-shipping-label/print-shipping-label.component';

@NgModule({
  declarations: [
    BuildingScanComponent,
    InterceptsComponent,
    ExceptionsComponent,
    PrintShippingLabelComponent,
    TableInterceptDropdownComponent,
    EnterShipperComponent,
    EnterServiceLevelComponent,
    PrintLabelPopoverComponent,
    RtsAddressFormComponent,
    AdditionalInfoFormComponent,
    ExceptionSummaryComponent,
    RecentExceptionsTableComponent,
    ExceptionsFormComponent,
    ExceptionEntryComponent,
    RtsFormComponent,
    EnterTrackingNumberComponent,
    EntryErrorsComponent,
  ],
  imports: [
    CommonModule,
    ExceptionsRoutingModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatChipsModule,
    MatIconModule,
    MatCheckboxModule,
    IonRow,
    IonCol,
    IonTextarea,
    IonButton,
    IonCard,
    IonInput,
    IonRadioGroup,
    IonItem,
    IonRadio,
    IonLabel,
    IonList,
    IonText,
    MatTooltip,
  ],
  exports: [PrintLabelPopoverComponent],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ExceptionsModule {}
