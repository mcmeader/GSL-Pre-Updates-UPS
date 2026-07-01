import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSelectModule } from '@angular/material/select';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { NgSelectModule } from '@ng-select/ng-select';
import { NgxMaterialTimepickerModule } from 'ngx-material-timepicker';
import { SharedModule } from '../shared/shared.module';
import { ArrivePopupComponent } from './arrive/arrive-popup/arrive-popup.component';
import { ArriveComponent } from './arrive/arrive.component';
import { DepartPopupComponent } from './depart/depart-popup/depart-popup.component';
import { DepartComponent } from './depart/depart.component';
import { OperationsComponent } from './operations.component';
import { OperationsRoutingModule } from './operations.routing.module';

@NgModule({
  declarations: [
    ArriveComponent,
    DepartComponent,
    ArrivePopupComponent,
    DepartPopupComponent,
    OperationsComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    FormsModule,
    ReactiveFormsModule,
    NgxMaterialTimepickerModule,
    MatSortModule,
    MatTableModule,
    MatIconModule,
    MatSelectModule,
    MatProgressSpinnerModule,
    NgSelectModule,
    OperationsRoutingModule,
    IonRow,
    IonCol,
    IonButton,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class OperationsModule {}
