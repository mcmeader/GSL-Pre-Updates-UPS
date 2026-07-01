import type { Routes } from '@angular/router';

export const INBOUND_ROUTES: Routes = [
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
    loadComponent: () =>
      import('./warehouse-scan/warehouse-scan.component').then(
        (m) => m.WarehouseScanComponent,
      ),
  },
  {
    path: 'warehouse-outbound',
    loadComponent: () =>
      import('./warehouse-outbound/warehouse-outbound.component').then(
        (m) => m.WarehouseOutboundComponent,
      ),
  },
  {
    path: 'cross-reference',
    loadComponent: () =>
      import('./cross-reference/cross-reference.component').then(
        (m) => m.CrossReferenceComponent,
      ),
  },
];
