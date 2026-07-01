import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserRoles } from 'src/app/core/enums';
import { CurrentLocation } from 'src/app/core/models/admin/location-admin.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ReportsPermissionsUtils } from 'src/app/core/utils/permissions/reports-permissions/reports-permissions.utils';
import { ReportButton } from '../reports.constants';

@Component({
  selector: 'app-report-button-group',
  templateUrl: './report-button-group.component.html',
  styleUrls: ['./report-button-group.component.scss'],
  standalone: false,
})
export class ReportButtonGroupComponent implements OnInit {
  @Input() sectionHeader!: string;
  @Input() buttons!: ReportButton[];
  @Input() hasAltSpacing!: number;
  @Input() locationIdo!: boolean;
  @Input() userRole!: UserRoles;
  @Input() sciIndicator!: number;
  @Output() emitButtonGroupClick = new EventEmitter();

  readonly destroy = inject(DestroyRef);
  private locationService = inject(LocationService);

  currentLocation!: CurrentLocation;

  constructor(public roleUtils: ReportsPermissionsUtils) {}

  ngOnInit(): void {
    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currentLocation = val;
      });
  }

  buttonClicked(button: ReportButton) {
    this.emitButtonGroupClick.emit(button);
  }
}
