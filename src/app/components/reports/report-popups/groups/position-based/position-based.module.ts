import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { SharedModule } from 'src/app/components/shared/shared.module';
import { SharedReportsModule } from '../../shared/shared-reports.module';
import { ManifestComponent } from './manifest/manifest.component';
import { OutboundExtractComponent } from './outbound-extract/outbound-extract.component';
import { OutboundScanComponent } from './outbound-scan/outbound-scan.component';
import { UldExtractComponent } from './uld-extract/uld-extract.component';

@NgModule({
  declarations: [
    OutboundExtractComponent,
    OutboundScanComponent,
    ManifestComponent,
    UldExtractComponent,
  ],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    ReactiveFormsModule,
    SharedReportsModule,
    IonRow,
    IonCol,
  ],
  exports: [
    OutboundExtractComponent,
    OutboundScanComponent,
    ManifestComponent,
    UldExtractComponent,
  ],
})
export class PositionBasedModule {}
