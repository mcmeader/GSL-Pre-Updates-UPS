import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SizeAuditComponent } from './size-audit/size-audit.component';
import { AdditionalHandlingComponent } from 'src/app/components/revenue-recovery/additional-handling/additional-handling.component';
import { WorldWideExpressFreightComponent } from './world-wide-express-freight/world-wide-express-freight.component';
import { WeightAuditComponent } from './weight-audit/weight-audit.component';

const routes: Routes = [
  { path: 'size-audit', component: SizeAuditComponent },
  { path: 'additional-handling', component: AdditionalHandlingComponent },
  {
    path: 'world-wide-express-freight',
    component: WorldWideExpressFreightComponent,
  },
  { path: 'weight-audit', component: WeightAuditComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RevenueRecoveryRoutingModule {}
