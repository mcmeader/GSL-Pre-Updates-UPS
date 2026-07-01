import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { SharedModule } from 'src/app/components/shared/shared.module';
import { SharedReportsModule } from '../../shared/shared-reports.module';
import { InboundExtractComponent } from './inbound-extract/inbound-extract.component';
import { WarehouseScanComponent } from './warehouse-scan/warehouse-scan.component';

@NgModule({
  declarations: [InboundExtractComponent, WarehouseScanComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    ReactiveFormsModule,
    SharedReportsModule,
    IonCol,
    IonRow,
  ],
  exports: [InboundExtractComponent, WarehouseScanComponent],
})
export class InboundModule {}
