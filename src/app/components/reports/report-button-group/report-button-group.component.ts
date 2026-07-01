import { AsyncPipe } from '@angular/common';
import { Component, inject, input, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { IonCol, IonGrid, IonRow } from '@ionic/angular/standalone';
import { LocationService } from '@services/admin/location/location.service';
import { ReportsPermissionsUtils } from '@utils/permissions/reports-permissions/reports-permissions.utils';
import { ReportButton } from '../reports.constants';
import { RequiredInputs } from './report-button-group.model';
import { ReportButtonComponent } from './report-button/report-button.component';

@Component({
  selector: 'app-report-button-group',
  templateUrl: './report-button-group.component.html',
  styleUrls: ['./report-button-group.component.scss'],
  imports: [IonGrid, IonRow, IonCol, ReportButtonComponent, AsyncPipe],
})
export class ReportButtonGroupComponent {
  readonly requiredInputs = input.required<RequiredInputs>();
  readonly roleUtils = inject(ReportsPermissionsUtils);
  readonly emitButtonGroupClick = output<ReportButton>();

  readonly locationService = inject(LocationService);
  readonly destroy = takeUntilDestroyed();

  buttonClicked(button: ReportButton): void {
    this.emitButtonGroupClick.emit(button);
  }
}
