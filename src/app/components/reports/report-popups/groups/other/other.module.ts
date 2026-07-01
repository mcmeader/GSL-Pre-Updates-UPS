import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { SharedModule } from 'src/app/components/shared/shared.module';
import { SharedReportsModule } from '../../shared/shared-reports.module';
import { ExceptionsScansComponent } from './exceptions-scans/exceptions-scans.component';
import { HeavygoodsForecastComponent } from './heavygoods-forecast/heavygoods-forecast.component';

@NgModule({
  declarations: [ExceptionsScansComponent, HeavygoodsForecastComponent],
  imports: [
    CommonModule,
    FormsModule,
    SharedModule,
    ReactiveFormsModule,
    SharedReportsModule,
    IonCol,
    IonRow,
  ],
  exports: [ExceptionsScansComponent, HeavygoodsForecastComponent],
})
export class OtherModule {}
