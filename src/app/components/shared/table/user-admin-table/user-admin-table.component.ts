import {
  AfterViewInit,
  Component,
  DestroyRef,
  inject,
  input,
  OnInit,
  output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import {
  MatCell,
  MatCellDef,
  MatColumnDef,
  MatHeaderCell,
  MatHeaderCellDef,
  MatHeaderRow,
  MatHeaderRowDef,
  MatNoDataRow,
  MatRow,
  MatRowDef,
  MatTable,
  MatTableDataSource,
} from '@angular/material/table';
import { AdminSearchCriteria } from '@enums/admin-search-criteria.enum';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonRow } from '@ionic/angular/standalone';
import { UserAdmin } from '@models/admin/user-admin.model';
import { Items } from '@models/common/items.model';
import { TableColumn } from '@models/common/table-column.model';
import { UserService } from '@services/admin/user/user.service';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ProfileModalComponent } from '@shared/modal/profile-modal/profile-modal.component';
import { FORM_STATUS } from '@shared/modal/profile-modal/profile-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { ERROR_TEXT, STATUS_OPTIONS } from '@shared/shared-constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { UserProfilePermissionUtils } from '@utils/permissions/user-profile-permissions/user-profile-permissions.utils';
import { BehaviorSubject, filter, map, take, tap } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { TableActionCellComponent } from '../components/table-action-cell/table-action-cell.component';
import { TableDropdownStatusComponent } from '../components/table-dropdown-status/table-dropdown-status.component';
import { TableHeaderDropdownComponent } from '../components/table-header-dropdown/table-header-dropdown.component';
import { TableHeaderComponent } from '../components/table-header/table-header.component';
import { TablePaginationComponent } from '../components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '../components/table-search-component/table-search.component';
import {
  ColumnIds,
  ColumnText,
  CONSTS,
  EXCEL_FILE_NAME,
  GLOBAL_ID_FILE_NAME,
} from './user-admin-table.constants';
import {
  OptionInput,
  RadioInput,
  RequiredInputs,
} from './user-admin-table.model';

/** UserAdminTableComponent
 *
 * Responsible for rendering and managing the Admin Search table.
 *
 * Features:
 * - Displays user administrative data with configurable columns
 * - Supports column-level searching, filtering, and pagination
 * - Enables role-based actions (view, add, edit, delete users)
 * - Integrates status and role dropdown filters
 * - Exports filtered results to Excel
 *
 * Behavior:
 * - Data is fetched based on current user role and location
 * - Filters are applied client-side using MatTableDataSource
 * - All subscriptions are automatically cleaned up using DestroyRef
 */
@Component({
  selector: 'app-user-admin-table',
  templateUrl: './user-admin-table.component.html',
  styleUrls: ['./user-admin-table.component.scss'],
  imports: [
    IonRow,
    MatCell,
    MatCellDef,
    MatColumnDef,
    MatHeaderCell,
    MatHeaderCellDef,
    MatHeaderRow,
    MatHeaderRowDef,
    MatNoDataRow,
    MatRow,
    MatRowDef,
    MatTable,
    NoResultsFoundComponent,
    TableActionCellComponent,
    TableDropdownStatusComponent,
    TableHeaderComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class UserAdminTableComponent implements OnInit, AfterViewInit {
  readonly commonUtils = inject(CommonUtils);
  readonly dialog = inject(MatDialog);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly roleUtils = inject(UserProfilePermissionUtils);
  private readonly userService = inject(UserService);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly firstOption = input<OptionInput>();
  readonly radioInput = input<RadioInput>();
  readonly secondOption = input<OptionInput>();

  readonly radioButtonChange = output<AdminSearchCriteria>();

  readonly COLUMNTEXT = ColumnText;
  readonly CONSTS = CONSTS;
  readonly ERROR_TEXT = ERROR_TEXT;
  readonly SELECT_ALL = STATUS_OPTIONS.ALL_SELECTED;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  currentUser?: UserAdmin;
  selectedUser!: UserAdmin;
  currRole = '';
  dataSource = new MatTableDataSource<UserAdmin>();
  dropdownOpen = [false, false];
  roles: Items[] = [];
  userData: UserAdmin[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  emailData = this.createTableColumn(ColumnIds.EMAIL);
  employeeIdData = this.createTableColumn(ColumnIds.EMPLOYEE_ID);
  firstNameData = this.createTableColumn(ColumnIds.FIRST_NAME);
  lastLoginData = this.createTableColumn(ColumnIds.LAST_LOGIN);
  lastNameData = this.createTableColumn(ColumnIds.LAST_NAME);
  locationData = this.createTableColumn(ColumnIds.LOCATION);
  locationGroupData = this.createTableColumn(ColumnIds.LOCATION_GROUP);
  statusData = this.createTableColumn(ColumnIds.STATUS);
  userIdData = this.createTableColumn(ColumnIds.USER_ID);
  userRoleData = this.createTableColumn(ColumnIds.USER_ROLE);

  private createTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
  }

  ngAfterViewInit(): void {
    this.dataSource.filterPredicate = this.commonUtils.createFilter();
  }

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user): user is UserAdmin => !!user),
        tap((user) => {
          this.currentUser = user;
          this.currRole = user.roleName;
          this.refreshData(this.currentUser?.locationCode);
          this.getRoles();
        }),
      )
      .subscribe();
  }

  addUser(user?: UserAdmin): void {
    const dialogRef = this.dialog.open(ProfileModalComponent, {
      width: '47.5rem',
      disableClose: true,
      data: {
        data: user ? user : null,
        formStatus: FORM_STATUS.ADD,
        disableEmailRole: true,
        modalHeader: CONSTS.ADD_USER_HEADER,
        isOwnProfile: false,
      },
    });
    dialogRef
      .afterClosed()
      .pipe(take(1))
      .subscribe((status) => {
        if (status) {
          this.refreshData(this.currentUser?.locationCode);
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        }
      });
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(this.dataSource, this.userData, [
      this.userIdData.formControl,
      this.employeeIdData.formControl,
      this.lastNameData.formControl,
      this.firstNameData.formControl,
      this.emailData.formControl,
      this.locationGroupData.formControl,
      this.locationData.formControl,
      this.lastLoginData.formControl,
    ]);

    this.resetSelectDropdowns.next(true);
  }

  editUser(user: UserAdmin): void {
    if (user) {
      const _userSnapshot = JSON.parse(JSON.stringify(user));
      const dialogRef = this.dialog.open(ProfileModalComponent, {
        width: '47.5rem',
        disableClose: true,
        data: {
          data: _userSnapshot,
          formStatus: FORM_STATUS.EDIT,
          disableEmailRole: true,
          modalHeader: CONSTS.EDIT_USER_HEADER,
          isOwnProfile: false,
        },
      });
      dialogRef
        .afterClosed()
        .pipe(take(1))
        .subscribe((status) => {
          if (status) {
            this.refreshData(this.currentUser?.locationCode);
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          }
        });
    }
  }

  emitRadioButtonChange($event: AdminSearchCriteria): void {
    this.radioButtonChange.emit($event);
  }

  exportExcel(): void {
    const filteredData = this.dataSource.filteredData.map((item) => ({
      loginId: item.loginId,
      employeeId: item.employeeId,
      familyName: item.familyName,
      givenName: item.givenName,
      locationCode: item.locationCode,
      locationGroupCode: item.locationGroupCode,
      roleName: item.roleName,
      email: item.email,
      lastLoggedIn: item.lastLoggedIn,
      enabled: item.enabled,
    }));
    this.commonUtils.exportExcel(
      Object.values(ColumnText),
      this.requiredInputs().isAdminSearch
        ? GLOBAL_ID_FILE_NAME
        : EXCEL_FILE_NAME,
      filteredData,
    );
  }

  getAllUsers(locationCode?: string): void {
    this.userService
      .getAllUsers(locationCode, this.requiredInputs().isAdminSearch)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((bundled) => {
        const users = bundled?.response?.users;
        if (users && users.length > 0) {
          users.sort((a, b) =>
            (a.familyName?.toString() || '').localeCompare(
              b.familyName?.toString() || '',
            ),
          );
          this.dataSource.data = users;
          users.forEach((data) => {
            this.userData.push(data);
          });
        } else {
          this.dataSource.data = [];
          this.userData = [];
        }
      });
  }

  getRoles(): void {
    this.userService
      .getAllRoles()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((res) => {
          // Add to User Role Dropdown
          res.response?.roles?.forEach((role) => {
            this.roles.push({
              id: role.roleName,
              selected: true,
            });
          });
          this.userService.setUserRoles$(res.response.roles);
        }),
      )
      .subscribe();
  }

  onStatusChangeForDropdown($event: unknown, field: TableColumn): void {
    field.ids[0] = $event as Items;
    this.search();
  }

  removeUser(admin: UserAdmin): void {
    this.commonPopupUtils
      .openWarningModal({
        header: this.CONSTS.REMOVE_USER_HEADER,
        body: this.CONSTS.REMOVE_USER_TEXT,
        extraText: `${admin?.givenName} ${admin?.familyName}`,
      })
      .afterClosed()
      .pipe(take(1))
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.removeUserFromList(admin);
        }
      });
  }

  removeUserFromList(selectedUser: UserAdmin): void {
    const selectedId = selectedUser?.loginId || '';
    if (selectedId) {
      this.userService
        .deleteUser(selectedId)
        .pipe(take(1))
        .subscribe(() => {
          this.refreshData(this.currentUser?.locationCode);
          const filteredData = this.dataSource.data.filter(
            (ele: UserAdmin) =>
              ele?.loginId?.toLowerCase() !=
              selectedUser?.loginId.toLowerCase(),
          );
          this.dataSource.data = filteredData;
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
        });
    }
  }

  search(): void {
    this.commonUtils.searchFilter(
      [
        this.userIdData,
        this.employeeIdData,
        this.lastNameData,
        this.firstNameData,
        this.locationGroupData,
        this.locationData,
        this.emailData,
        this.lastLoginData,
      ],
      this.dataSource,
      [this.statusData, this.userRoleData],
    );
  }

  viewUser(user: UserAdmin): void {
    const _userSnapshot = JSON.parse(JSON.stringify(user));
    this.dialog.open(ProfileModalComponent, {
      width: '47.5rem',
      disableClose: true,
      data: {
        data: _userSnapshot,
        formStatus: FORM_STATUS.VIEW,
        disableEmailRole: true,
        showButton: false,
        modalHeader: CONSTS.VIEW_USER_HEADER,
        isOwnProfile: false,
      },
    });
  }

  get canAddUsers(): any {
    return this.roleUtils.canAddUsers(this.currRole);
  }

  get canDeleteUsers(): any {
    return this.roleUtils.canDeleteUsers(this.currRole);
  }

  get canEditUsers(): any {
    return this.roleUtils.canEditUsers(this.currRole);
  }

  get isFilterEnabled(): any {
    return (
      this.userIdData.formControl.value !== '' ||
      this.employeeIdData.formControl.value !== '' ||
      this.lastNameData.formControl.value !== '' ||
      this.firstNameData.formControl.value !== '' ||
      this.locationData.formControl.value !== '' ||
      this.locationGroupData.formControl.value !== '' ||
      this.emailData.formControl.value !== '' ||
      this.lastLoginData.formControl.value !== '' ||
      this.userRoleData.ids.length > 0 ||
      this.statusData.ids.length > 0
    );
  }

  private refreshData(locationCode?: string): void {
    this.clearAllFilters();
    this.userData = [];
    this.userIdData.ids = [];
    this.employeeIdData.ids = [];
    this.lastNameData.ids = [];
    this.firstNameData.ids = [];
    this.emailData.ids = [];
    this.locationData.ids = [];
    this.locationGroupData.ids = [];
    this.userRoleData.ids = [];

    // get all users from every group if true
    // otherwise get by current selected location
    if (this.requiredInputs().isAdminSearch) {
      this.getAllUsers();
    } else {
      this.getAllUsers(locationCode);
    }
  }
}
