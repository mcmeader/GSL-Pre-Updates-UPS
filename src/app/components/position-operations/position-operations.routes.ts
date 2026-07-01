import type { Routes } from '@angular/router';

export const POSITION_BASED_OPS_ROUTES: Routes = [
  {
    path: 'outbound-scan-gle',
    loadComponent: () =>
      import('./outbound-scan-gle/outbound-scan-gle.component').then(
        (m) => m.OutboundScanGleComponent,
      ),
  },
  {
    path: 'end-outbound-scan-gle',
    loadComponent: () =>
      import('./end-outbound-scan-gle/end-outbound-scan-gle.component').then(
        (m) => m.EndOutboundScanGleComponent,
      ),
  },
  {
    path: 'clear-security-screening',
    loadComponent: () =>
      import('./clear-security-screening/clear-security-screening.component').then(
        (m) => m.ClearSecurityScreeningComponent,
      ),
  },
  {
    path: 'intercept-summary',
    loadComponent: () =>
      import('./intercept-summary/intercept-summary.component').then(
        (m) => m.InterceptSummaryComponent,
      ),
  },
  {
    path: 'active-carry-over-loads',
    loadComponent: () =>
      import('./active-carry-over-loads/active-carry-over-loads.component').then(
        (m) => m.ActiveCarryOverLoadsComponent,
      ),
  },
];
