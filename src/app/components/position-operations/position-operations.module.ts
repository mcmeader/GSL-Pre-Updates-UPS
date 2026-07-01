import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import {
  IonButton,
  IonCol,
  IonRow,
  IonTextarea,
} from '@ionic/angular/standalone';
import { SharedModule } from '../shared/shared.module';
import { TableComponent } from '../shared/table/components/table/table.component';
import { ActiveCarryOverLoadsComponent } from './active-carry-over-loads/active-carry-over-loads.component';
import { ClearSecurityScreeningComponent } from './clear-security-screening/clear-security-screening.component';
import { NewSecurityScreeningModalComponent } from './clear-security-screening/new-security-screening-modal/new-security-screening-modal.component';
import { ConfirmEndOfOutboundModalComponent } from './end-outbound-scan-gle/confirm-end-of-outbound-modal/confirm-end-of-outbound-modal.component';
import { EndOutboundScanGleComponent } from './end-outbound-scan-gle/end-outbound-scan-gle.component';
import { EndScanSuccessfulModalComponent } from './end-outbound-scan-gle/end-scan-successful-modal/end-scan-successful-modal.component';
import { AddNewLocalInterceptModalComponent } from './intercept-summary/add-new-local-intercept-modal/add-new-local-intercept-modal.component';
import { InterceptSummaryExpandedRowComponent } from './intercept-summary/intercept-summary-expanded-row/intercept-summary-expanded-row.component';
import { InterceptSummaryComponent } from './intercept-summary/intercept-summary.component';
import { AddEditUldModalComponent } from './outbound-scan-gle/add-edit-uld-modal/add-edit-uld-modal.component';
import { CloseUldModalComponent } from './outbound-scan-gle/close-uld-modal/close-uld-modal.component';
import { OutboundScanGleModalComponent } from './outbound-scan-gle/outbound-scan-gle-modal/outbound-scan-gle-modal.component';
import { OutboundScanGleComponent } from './outbound-scan-gle/outbound-scan-gle.component';
import { TransferUldModalComponent } from './outbound-scan-gle/transfer-uld-modal/transfer-uld-modal.component';
import { PositionOperationsRoutingModule } from './position-operations-routing.module';

@NgModule({
  declarations: [
    OutboundScanGleComponent,
    TransferUldModalComponent,
    AddEditUldModalComponent,
    CloseUldModalComponent,
    EndOutboundScanGleComponent,
    EndScanSuccessfulModalComponent,
    ConfirmEndOfOutboundModalComponent,
    ClearSecurityScreeningComponent,
    NewSecurityScreeningModalComponent,
    InterceptSummaryComponent,
    InterceptSummaryExpandedRowComponent,
    AddNewLocalInterceptModalComponent,
    ActiveCarryOverLoadsComponent,
    OutboundScanGleModalComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    PositionOperationsRoutingModule,
    FormsModule,
    IonRow,
    IonCol,
    IonButton,
    IonTextarea,
    TableComponent,
    MatDialogModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class PositionOperationsModule {}
