import type { Routes } from '@angular/router';

export const REVENUE_RECOVERY_ROUTES: Routes = [
  {
    path: 'size-audit',
    loadComponent: () =>
      import('./size-audit/size-audit.component').then(
        (m) => m.SizeAuditComponent,
      ),
  },
  {
    path: 'additional-handling',
    loadComponent: () =>
      import('src/app/components/revenue-recovery/additional-handling/additional-handling.component').then(
        (m) => m.AdditionalHandlingComponent,
      ),
  },
  {
    path: 'world-wide-express-freight',
    loadComponent: () =>
      import('./world-wide-express-freight/world-wide-express-freight.component').then(
        (m) => m.WorldWideExpressFreightComponent,
      ),
  },
  {
    path: 'weight-audit',
    loadComponent: () =>
      import('./weight-audit/weight-audit.component').then(
        (m) => m.WeightAuditComponent,
      ),
  },
];
