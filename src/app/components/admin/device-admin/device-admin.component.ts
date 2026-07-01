import { DatePipe } from '@angular/common';
import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  DestroyRef,
  inject,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { Items } from '@common-models/items.model';
import { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { UserRoles } from '@enums/user-roles.enum';
import { IonRow } from '@ionic/angular/standalone';
import {
  AddDeviceReturn,
  DeviceAdmin,
  GetAllDevices,
} from '@models/admin/device-admin.model';
import { UserAdmin } from '@models/admin/user-admin.model';
import { UserService } from '@services/admin/user/user.service';
import { DeviceService } from '@services/device/device.service';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { STATUS_OPTIONS } from '@shared/shared-constants';
import { TableActionCellComponent } from '@table-components/table-action-cell/table-action-cell.component';
import { TableDropdownStatusComponent } from '@table-components/table-dropdown-status/table-dropdown-status.component';
import { TableHeaderComponent } from '@table-components/table-header/table-header.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { TableSortingBoxComponent } from '@table-components/table-sorting-box/table-sorting-box.component';
import { CommonUtils } from '@utils/common/common.utils';
import { DevicePersmissionsUtilsService } from '@utils/permissions/device-permissions/device-persmissions.utils.service';
import { BehaviorSubject, filter, mergeMap, Observable, take, tap } from 'rxjs';
import { AddDeviceComponent } from './add-device/add-device.component';
import { DeleteDeviceComponent } from './delete-device/delete-device.component';
import {
  ColumnIds,
  ColumnText,
  DISPLAY_TEXT,
  EXCEL_COLUMNS,
  EXCEL_FILE_NAME,
  STATUS_ICONS,
} from './device-admin.constants';
@Component({
  selector: 'app-device-admin',
  templateUrl: './device-admin.component.html',
  styleUrls: ['./device-admin.component.scss'],
  imports: [
    MatTableModule,
    MatSortModule,
    TableHeaderComponent,
    TableSearchComponent,
    TableSortingBoxComponent,
    IonRow,
    NoResultsFoundComponent,
    TablePaginationComponent,
    TableActionCellComponent,
    TableDropdownStatusComponent,
    DatePipe,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class DeviceAdminComponent {
  readonly sort = viewChild.required(MatSort);

  readonly CONSTANTS = DISPLAY_TEXT;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMNTEXT = ColumnText;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;
  readonly statusIcons = STATUS_ICONS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly destroy = inject(DestroyRef);

  public commonUtils = inject(CommonUtils);
  public devicePermissionsUtils = inject(DevicePersmissionsUtilsService);
  private userService = inject(UserService);
  private deviceService = inject(DeviceService);

  private readonly dialog = inject(MatDialog);
  private destroyRef = inject(DestroyRef);

  tableRowElement!: HTMLCollection;
  devices$!: Observable<GetAllDevices>;
  currentUser!: UserAdmin;
  currentUserRole!: UserRoles;
  userLocation!: string;
  editedDevice!: DeviceAdmin;

  statusOptionChange = false;
  devicesList: DeviceAdmin[] = [];
  dropdownOpen = [false];

  // Table variables
  sortLastUsedAsc = false;
  sortAddedAsc = false;

  employeeIdData: TableColumn = this.commonUtils.createTableColumn(
    ColumnIds.EMPLOYEE_ID,
  );
  emailData: TableColumn = this.commonUtils.createTableColumn(ColumnIds.EMAIL);
  lastNameData: TableColumn = this.commonUtils.createTableColumn(
    ColumnIds.LAST_NAME,
  );
  firstNameData: TableColumn = this.commonUtils.createTableColumn(
    ColumnIds.FIRST_NAME,
  );
  lastUsedData: TableColumn = this.commonUtils.createTableColumn(
    ColumnIds.LAST_USED,
  );
  addedData: TableColumn = this.commonUtils.createTableColumn(ColumnIds.ADDED);
  addedByData: TableColumn = this.commonUtils.createTableColumn(
    ColumnIds.ADDED_BY,
  );
  enabledData: TableColumn = this.commonUtils.createTableColumn(
    ColumnIds.ENABLED,
  );

  dataSource = new MatTableDataSource<DeviceAdmin>();
  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroyRef),
        filter((user): user is UserAdmin => !!user),
        tap((user) => {
          this.currentUser = user;
          this.currentUserRole = user.roleName;
          this.userLocation = user.locationCode;
          this.clearAllFilters();
        }),
        mergeMap(() => this.getDevices()),
      )
      .subscribe();
  }

  exportExcel(): void {
    this.commonUtils.exportExcel(
      EXCEL_COLUMNS,
      EXCEL_FILE_NAME,
      this.dataSource.filteredData,
      [
        'id',
        'driverId',
        'locationCode',
        'driverId',
        'os',
        'buildVersion',
        'model',
      ],
    );
  }

  search() {
    this.commonUtils.searchFilter(
      [
        this.employeeIdData,
        this.emailData,
        this.lastNameData,
        this.firstNameData,
        this.lastUsedData,
        this.addedData,
        this.lastUsedData,
        this.addedByData,
      ],
      this.dataSource,
      [this.enabledData],
    );
  }

  onStatusChangeForDropdowns(
    $event: string | boolean | unknown[],
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    this.search();
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(this.dataSource, this.dataSource.data, [
      this.employeeIdData.formControl,
      this.emailData.formControl,
      this.lastNameData.formControl,
      this.firstNameData.formControl,
      this.lastUsedData.formControl,
      this.addedData.formControl,
      this.addedByData.formControl,
      this.enabledData.formControl,
    ]);
    this.sortAddedAsc = false;
    this.sortLastUsedAsc = false;

    this.sortData(ColumnIds.ADDED, false);
    this.resetSelectDropdowns.next(true);
  }

  addDevice() {
    this.dialog
      .open(AddDeviceComponent, {
        disableClose: true,
        data: {
          editMode: false,
          currLocation: this.userLocation,
        },
        width: '50vw',
      })
      .afterClosed()
      .subscribe((_newValue: AddDeviceReturn) => {
        // TODO: Integrate addDeviceByLocation API when backend is ready
        // this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
      });
  }

  editDevice(data: DeviceAdmin) {
    this.deviceService
      .getDeviceById(data.id)
      .pipe()
      .subscribe((deviceData) => {
        this.dialog
          .open(AddDeviceComponent, {
            disableClose: true,
            data: {
              editMode: true,
              currLocation: this.userLocation,
              editData: deviceData.response,
            },
            width: '50vw',
          })
          .afterClosed()
          .subscribe((_newValue: AddDeviceReturn) => {
            // TODO: Integrate addDeviceByLocation API when backend is ready
          });
      });
  }

  deleteDevice(device: DeviceAdmin) {
    this.dialog
      .open(DeleteDeviceComponent, {
        disableClose: true,
        data: {
          id: device?.id,
          emailId: device?.email,
        },
        width: '20rem',
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp) {
          // TODO: Integrate deleteDevice API when backend is ready
        }
      });
  }

  sortData(column: string, flipValue = true) {
    if (flipValue) {
      if (column === ColumnIds.LAST_USED) {
        this.sortLastUsedAsc = !this.sortLastUsedAsc;
      }

      if (column === ColumnIds.ADDED) {
        this.sortAddedAsc = !this.sortAddedAsc;
      }
    }

    this.dataSource.data.sort((a: DeviceAdmin, b: DeviceAdmin) => {
      switch (column) {
        case ColumnIds.LAST_USED:
          return this.convertData(
            a.lastLoggedIn,
            b.lastLoggedIn,
            this.sortLastUsedAsc,
          );
        case ColumnIds.ADDED:
          return this.convertData(
            a?.insertTime ?? '',
            b?.insertTime ?? '',
            this.sortAddedAsc,
          );
        default:
          return 0;
      }
    });
    this.dataSource._updateChangeSubscription();
  }

  get isFilterEnabled() {
    return (
      this.employeeIdData.formControl.value !== '' ||
      this.emailData.formControl.value !== '' ||
      this.lastNameData.formControl.value !== '' ||
      this.firstNameData.formControl.value !== '' ||
      this.sortLastUsedAsc === true ||
      this.sortAddedAsc === true ||
      this.addedByData.formControl.value !== '' ||
      this.enabledData.ids.length > 0
    );
  }

  private convertData(a: string, b: string, sortAsc: boolean) {
    const aVal = a ? a.toString().toLowerCase() : '';
    const bVal = b ? b.toString().toLowerCase() : '';
    if (sortAsc) {
      return bVal.localeCompare(aVal);
    } else {
      return aVal.localeCompare(bVal);
    }
  }

  private getDevices() {
    return this.deviceService
      .getAllDevicesByLocation(this.currentUser.locationCode)
      .pipe(
        take(1),
        tap((getDevices) => {
          this.dataSource.data =
            getDevices?.response?.devices.map((val) => {
              return {
                employeeId: val.employeeId?.toUpperCase(),
                email: val.email?.toUpperCase(),
                lastName: val.lastName?.toUpperCase(),
                firstName: val.firstName?.toUpperCase(),
                lastLoggedIn: val.lastLoggedIn,
                insertTime: val.insertTime,
                addedBy: val.addedBy?.toUpperCase(),
                enabled: val.enabled,
                id: val.id,
              };
            }) || [];
          this.dataSource.sort = this.sort();
          this.dataSource.filterPredicate = this.commonUtils.createFilter();
          this.sortData(ColumnIds.ADDED, false);
        }),
      );
  }
}
