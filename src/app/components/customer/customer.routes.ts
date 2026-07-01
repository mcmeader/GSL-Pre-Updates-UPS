import { Route } from '@angular/router';

export const CUSTOMER_ROUTES: Route[] = [
  {
    path: 'load-transfer',
    loadComponent: () =>
      import('./load-transfer/load-transfer.component').then(
        (c) => c.LoadTransferComponent,
      ),
  },
  {
    path: 'reprocess-edi',
    loadComponent: () =>
      import('./reprocess-edi/reprocess-edi.component').then(
        (c) => c.ReprocessEdiComponent,
      ),
  },
  {
    path: 'reprocess-cvis',
    loadComponent: () =>
      import('./reprocess-cvis/reprocess-cvis.component').then(
        (c) => c.ReprocessCvisComponent,
      ),
  },
];
