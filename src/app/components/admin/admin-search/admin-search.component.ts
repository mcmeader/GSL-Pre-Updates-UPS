import { Component } from '@angular/core';
import { AdminSearchCriteria } from '@enums/admin-search-criteria.enum';
import { LocationAdminTableComponent } from '@shared/table/location-admin-table/location-admin-table.component';
import { UserAdminTableComponent } from '@shared/table/user-admin-table/user-admin-table.component';
import { DISPLAY_TEXT } from './admin-search.constants';

@Component({
  selector: 'app-admin-search',
  templateUrl: './admin-search.component.html',
  imports: [LocationAdminTableComponent, UserAdminTableComponent],
})
export class AdminSearchComponent {
  readonly CONSTANTS = DISPLAY_TEXT;

  readonly filter = AdminSearchCriteria;
  selectedFilter = AdminSearchCriteria.LOCATIONADMIN;

  radioGroupValue(event: AdminSearchCriteria): void {
    this.selectedFilter = event;
  }
}
