import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { WarehouseScanComponent } from './warehouse-scan/warehouse-scan.component';
import { WarehouseOutboundComponent } from './warehouse-outbound/warehouse-outbound.component';
import { CrossReferenceComponent } from './cross-reference/cross-reference.component';

const routes: Routes = [
  {
    path: 'inbound-scan',
    loadComponent: () =>
      import('./inbound-scan/inbound-scan.component').then(
        (c) => c.InboundScanComponent,
      ),
  },
  {
    path: 'enhanced-inbound-scan',
    loadComponent: () =>
      import('./enhanced-inbound-scan/enhanced-inbound-scan.component').then(
        (c) => c.EnhancedInboundScanComponent,
      ),
  },
  {
    path: 'warehouse-scan',
    component: WarehouseScanComponent,
  },
  {
    path: 'warehouse-outbound',
    component: WarehouseOutboundComponent,
  },
  {
    path: 'cross-reference',
    component: CrossReferenceComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class InboundRoutingModule {}
