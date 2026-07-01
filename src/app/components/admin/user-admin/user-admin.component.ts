import { Component } from '@angular/core';
import { UserAdminTableComponent } from '@shared/table/user-admin-table/user-admin-table.component';

@Component({
  selector: 'app-user-admin',
  templateUrl: './user-admin.component.html',
  imports: [UserAdminTableComponent],
})
export class UserAdminComponent {
  readonly HEADER_TEXT = $localize`User Admin`;
}
