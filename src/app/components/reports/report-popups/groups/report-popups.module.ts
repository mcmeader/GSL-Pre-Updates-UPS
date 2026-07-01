import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { PositionBasedModule } from './position-based/position-based.module';
import { RevenueRecoveryModule } from './revenue-recovery/revenue-recovery.module';
import { InboundModule } from './inbound/inbound.module';
import { OtherModule } from './other/other.module';

const modules = [
  PositionBasedModule,
  RevenueRecoveryModule,
  InboundModule,
  OtherModule,
];
@NgModule({
  imports: [...modules],
  exports: [...modules],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class ReportPopupsModule {}
