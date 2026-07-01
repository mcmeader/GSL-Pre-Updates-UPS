import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';

import { ReactiveFormsModule } from '@angular/forms';
import { IonButton, IonCard, IonCol, IonRow } from '@ionic/angular/standalone';
import { SharedModule } from '../shared/shared.module';
import { CrossReferenceComponent } from './cross-reference/cross-reference.component';
import { InboundRoutingModule } from './inbound-routing.module';
import { WarehouseOutboundComponent } from './warehouse-outbound/warehouse-outbound.component';
import { WarehouseScanComponent } from './warehouse-scan/warehouse-scan.component';
import { TableComponent } from '../shared/table/components/table/table.component';

@NgModule({
  declarations: [
    WarehouseScanComponent,
    WarehouseOutboundComponent,
    CrossReferenceComponent,
  ],
  imports: [
    CommonModule,
    InboundRoutingModule,
    SharedModule,
    ReactiveFormsModule,
    IonRow,
    IonCol,
    IonCard,
    IonButton,
    TableComponent,
  ],
})
export class InboundModule {}
