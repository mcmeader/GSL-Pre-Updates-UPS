import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { SharedModule } from '../shared/shared.module';
import { AdditionalHandlingComponent } from './additional-handling/additional-handling.component';
import { RevenueRecoveryRoutingModule } from './revenue-recovery.routing.module';
import { SizeAuditComponent } from './size-audit/size-audit.component';
import { WeightAuditComponent } from './weight-audit/weight-audit.component';
import { WorldWideExpressFreightComponent } from './world-wide-express-freight/world-wide-express-freight.component';

@NgModule({
  declarations: [
    SizeAuditComponent,
    AdditionalHandlingComponent,
    WeightAuditComponent,
    WorldWideExpressFreightComponent,
  ],
  imports: [
    CommonModule,
    RevenueRecoveryRoutingModule,
    MatSortModule,
    MatCheckboxModule,
    MatTableModule,
    SharedModule,
    ReactiveFormsModule,
    FormsModule,
    IonRow,
    IonCol,
    IonButton,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class RevenueRecoveryModule {}
