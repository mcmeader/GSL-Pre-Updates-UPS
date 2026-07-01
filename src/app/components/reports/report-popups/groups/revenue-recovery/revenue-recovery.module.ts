import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { SharedModule } from 'src/app/components/shared/shared.module';
import { SharedReportsModule } from '../../shared/shared-reports.module';
import { RevenueRecoveryAuditComponent } from './revenue-recovery-audit/revenue-recovery-audit.component';

@NgModule({
  declarations: [RevenueRecoveryAuditComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    ReactiveFormsModule,
    SharedReportsModule,
    IonRow,
    IonCol,
  ],
  exports: [RevenueRecoveryAuditComponent],
})
export class RevenueRecoveryModule {}
