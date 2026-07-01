import { Route } from '@angular/router';

export const SCI_ROUTES: Route[] = [
  {
    path: 'shipper-config',
    loadComponent: () =>
      import('./shipper-config/shipper-config.component').then(
        (c) => c.ShipperConfigComponent,
      ),
  },
  {
    path: 'cvis-swap',
    loadComponent: () =>
      import('./cvis-swap/cvis-swap.component').then(
        (c) => c.CvisSwapComponent,
      ),
  },
  {
    path: 'edi-swap',
    loadComponent: () =>
      import('./edi-swap/edi-swap.component').then((c) => c.EdiSwapComponent),
  },
];
