import { Component } from '@angular/core';
import { LocationAdminTableComponent } from '@shared/table/location-admin-table/location-admin-table.component';

@Component({
  selector: 'app-location-admin',
  templateUrl: './location-admin.component.html',
  imports: [LocationAdminTableComponent],
})
export class LocationAdminComponent {
  readonly HEADER_TEXT = $localize`Location Admin`;
}
