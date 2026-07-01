import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ArriveComponent } from './arrive/arrive.component';
import { DepartComponent } from './depart/depart.component';

const routes: Routes = [
  { path: 'arrive', component: ArriveComponent },
  { path: 'depart', component: DepartComponent },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class OperationsRoutingModule {}
