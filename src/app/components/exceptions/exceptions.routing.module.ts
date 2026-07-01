import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { BuildingScanComponent } from './building-scan/building-scan.component';
import { ExceptionsComponent } from './exceptions-screen/exceptions.component';
import { InterceptsComponent } from './intercepts/intercepts.component';
import { PrintShippingLabelComponent } from './print-shipping-label/print-shipping-label.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'building-scan',
    component: BuildingScanComponent,
  },
  {
    path: 'intercepts',
    component: InterceptsComponent,
  },
  {
    path: 'exceptions',
    component: ExceptionsComponent,
  },
  {
    path: 'print-shipping-label',
    component: PrintShippingLabelComponent,
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class ExceptionsRoutingModule {}
