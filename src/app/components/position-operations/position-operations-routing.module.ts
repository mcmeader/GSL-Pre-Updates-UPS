import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { OutboundScanGleComponent } from './outbound-scan-gle/outbound-scan-gle.component';
import { EndOutboundScanGleComponent } from './end-outbound-scan-gle/end-outbound-scan-gle.component';
import { ClearSecurityScreeningComponent } from './clear-security-screening/clear-security-screening.component';
import { InterceptSummaryComponent } from './intercept-summary/intercept-summary.component';
import { ActiveCarryOverLoadsComponent } from './active-carry-over-loads/active-carry-over-loads.component';

const routes: Routes = [
  { path: 'outbound-scan-gle', component: OutboundScanGleComponent },
  { path: 'end-outbound-scan-gle', component: EndOutboundScanGleComponent },
  {
    path: 'clear-security-screening',
    component: ClearSecurityScreeningComponent,
  },
  {
    path: 'intercept-summary',
    component: InterceptSummaryComponent,
  },
  {
    path: 'active-carry-over-loads',
    component: ActiveCarryOverLoadsComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class PositionOperationsRoutingModule {}
