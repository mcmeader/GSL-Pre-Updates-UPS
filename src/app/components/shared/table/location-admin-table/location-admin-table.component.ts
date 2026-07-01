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
import type {
  Location,
  LocationProfile,
  PostLocationProfileResponse,
} from '@models/admin/location-admin.model';
import { UserAdmin } from '@models/admin/user-admin.model';
import { Items } from '@models/common/items.model';
import { TableColumn } from '@models/common/table-column.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import {
  ERROR_TEXT,
  NO_RESULTS,
  SELECT_ALL_TEXT,
  STATUS_OPTIONS,
} from '@shared/shared-constants';
import { CommonUtils } from '@utils/common/common.utils';
import { LocationPermissionUtils } from '@utils/permissions/location-permissions/location-permissions.utils';
import {
  BehaviorSubject,
  filter,
  map,
  mergeMap,
  Observable,
  of,
  switchMap,
  take,
  tap,
} from 'rxjs';
import { LocationProfilePopupComponent } from 'src/app/components/admin/location-admin/location-profile-popup/location-profile-popup.component';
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
  FilteredLocation,
  SelectedLocationType,
} from './location-admin-table.constants';
import {
  OptionInput,
  RadioInput,
  RequiredInputs,
} from './location-admin-table.model';

@Component({
  selector: 'app-location-admin-table',
  templateUrl: './location-admin-table.component.html',
  styleUrls: ['./location-admin-table.component.scss'],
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
    TableActionCellComponent,
    TableDropdownStatusComponent,
    TableHeaderComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class LocationAdminTableComponent implements OnInit, AfterViewInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly locationService = inject(LocationService);
  private readonly roleUtils = inject(LocationPermissionUtils);
  private readonly userService = inject(UserService);

  readonly requiredInputs = input.required<RequiredInputs>();
  readonly firstOption = input<OptionInput>();
  readonly radioInput = input<RadioInput>();
  readonly secondOption = input<OptionInput>();

  readonly radioButtonChange = output<AdminSearchCriteria>();

  readonly COLUMNTEXT = ColumnText;
  readonly CONSTS = CONSTS;
  readonly ERROR_TEXT = ERROR_TEXT;
  readonly NO_RESULTS = NO_RESULTS;
  readonly SELECT_ALL = SELECT_ALL_TEXT;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  currentUser!: UserAdmin | undefined;
  editedRecordIndex!: number;
  selectedLocation!: SelectedLocationType;
  dataSource = new MatTableDataSource<Location>();
  dropdownOpen = [false, false, false];
  edit = false;
  locationData: Location[] = [];
  removeLocation = false;
  removeLocationConfirm = false;
  removeUser = false;
  timeZoneDropDown: Items[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  apiKeyData = this.commonUtils.createTableColumn(ColumnIds.API_KEY);
  countryData = this.commonUtils.createTableColumn(ColumnIds.COUNTRY);
  districtData = this.commonUtils.createTableColumn(ColumnIds.DISTRICT);
  locationCodeData = this.commonUtils.createTableColumn(
    ColumnIds.LOCATION_CODE,
  );
  locationGroupsData = this.commonUtils.createTableColumn(
    ColumnIds.LOCATION_GROUPS,
  );
  locationNameData = this.commonUtils.createTableColumn(
    ColumnIds.LOCATION_NAME,
  );
  messagingData = this.commonUtils.createTableColumn(ColumnIds.MESSAGING);
  packageSlicData = this.commonUtils.createTableColumn(ColumnIds.PACKAGE_SLIC);
  portCodeData = this.commonUtils.createTableColumn(ColumnIds.PORT_CODE);
  regionData = this.commonUtils.createTableColumn(ColumnIds.REGION);
  timeZoneData = this.commonUtils.createTableColumn(ColumnIds.TIME_ZONE);

  ngAfterViewInit(): void {
    this.dataSource.filterPredicate = this.commonUtils.createFilter();
  }

  ngOnInit(): void {
    this.currentUser = {} as UserAdmin;
    this.dataSource.data = [];

    this.userService
      .getCurrentUser$()
      .pipe(
        filter((user) => !!user),
        switchMap((user) => {
          this.currentUser = user;

          return this.getLocationData(user?.locationGroupId).pipe(
            tap(() => {
              const data = [
                ...new Set(this.dataSource.data.map((val) => val.timeZone)),
              ];
              this.timeZoneDropDown = data
                .map((val) => {
                  return { id: val, selected: true };
                })
                .sort((a, b) => a.id.localeCompare(b.id));
            }),
          );
        }),
      )
      .subscribe();

    this.locationService
      .getEditedLocation$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((locationProfile) => !!locationProfile),
      )
      .subscribe((resp) => {
        if (this.editedRecordIndex !== undefined) {
          const tableData = this.dataSource.data;
          tableData[this.editedRecordIndex] = {
            ...(resp as unknown as Location),
            locationCode: resp.locationDetails.code,
            locationName: resp.locationDetails.name,
            messaging: resp.configurations.externalSystems.messagingActive,
          };
          this.dataSource.data = [...tableData];
        }
      });
  }

  addLocation(): void {
    this.edit = false;
    this.commonUtils.updateBanner(false);
    this.openProfile$({} as LocationProfile, false).subscribe();
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.locationData,
      [
        this.locationCodeData.formControl,
        this.locationNameData.formControl,
        this.portCodeData.formControl,
        this.packageSlicData.formControl,
        this.locationGroupsData.formControl,
        this.countryData.formControl,
        this.regionData.formControl,
        this.districtData.formControl,
      ],
      [this.timeZoneData, this.messagingData, this.apiKeyData],
    );
    this.resetSelectDropdowns.next(true);
  }

  editLocation(data: Location, index: number): void {
    this.editedRecordIndex = index;
    this.commonUtils.updateBanner(false);
    this.locationService
      .getLocationProfile(data.locationCode)
      .pipe(
        take(1),
        mergeMap((profile) => {
          return this.openProfile$(profile?.response, true);
        }),
      )
      .subscribe();
  }

  openProfile$(profile: LocationProfile, edit?: boolean) {
    return this.dialog
      .open(LocationProfilePopupComponent, {
        disableClose: true,
        data: {
          profile: profile,
          edit: edit,
        },
      })
      .afterClosed()
      .pipe(
        mergeMap((response: PostLocationProfileResponse) => {
          if (response?.code === 200) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
            return this.getLocationData(this.currentUser?.locationGroupId);
          } else {
            return of(false);
          }
        }),
      );
  }

  emitRadioButtonChange($event: AdminSearchCriteria): void {
    this.radioButtonChange.emit($event);
  }

  private simplifyDataSource(): FilteredLocation[] {
    const temp: FilteredLocation[] = [];

    this.dataSource.filteredData.forEach((item) => {
      temp.push({
        locationCode: item.locationCode.toString(),
        locationName: item.locationName,
        portCode: item.portCode,
        pkgSlic: item.pkgSlic,
        country: item.country,
        region: item.region,
        district: item.district,
        timeZone: item.timeZone,
        locationGroups: item.locationGroups,
        messaging: item.messaging,
        hasApiKey: item.hasApiKey,
      });
    });
    return temp;
  }

  exportExcel(): void {
    const mappedTableData = this.simplifyDataSource();
    this.commonUtils.exportExcel(
      Object.values(ColumnText),
      EXCEL_FILE_NAME,
      mappedTableData,
    );
  }

  getLocationData(groupId: number | undefined): Observable<void> {
    if (groupId !== undefined) {
      return this.locationService
        .getLocationsByGroup(
          this.requiredInputs().isAdminSearch ? null : groupId,
          this.requiredInputs().isAdminSearch,
        )
        .pipe(
          take(1),
          map((locations) => {
            const locationData = locations?.response?.locations;
            locationData?.sort((a, b) =>
              a.locationCode.localeCompare(b.locationCode),
            );
            this.locationData = locationData || [];
            this.dataSource.data = this.locationData;
            this.clearAllFilters();
          }),
        );
    } else {
      return of();
    }
  }

  onRemoveLocation(): void {
    const tableData = this.dataSource.data;
    tableData.splice(this.selectedLocation.index, 1);
    this.dataSource.data = [...tableData];
    this.removeLocationConfirm = false;
  }

  search(): void {
    this.commonUtils.searchFilter(
      [
        this.locationCodeData,
        this.locationNameData,
        this.portCodeData,
        this.packageSlicData,
        this.locationGroupsData,
        this.countryData,
        this.regionData,
        this.districtData,
      ],
      this.dataSource,
      [this.timeZoneData, this.messagingData, this.apiKeyData],
    );
  }

  onStatusChangeForDropdowns(
    $event: string | boolean | unknown[],
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    this.search();
  }

  setTimeZoneOption(): any {
    const seen = new Set();
    this.timeZoneDropDown = this.dataSource.data
      .filter((location) => {
        if (seen.has(location.timeZone)) return false;
        seen.add(location.timeZone);
        return true;
      })
      .map((location) => ({
        id: location.timeZone,
        selected: true,
      }));
  }

  get canAddLocations(): any {
    const role = this.currentUser?.roleName;
    return this.roleUtils.canAddLocation(role);
  }

  get canEditDeleteLocation(): any {
    const role = this.currentUser?.roleName;
    return this.roleUtils.canEditLocation(role);
  }

  get isFilterEnabled(): any {
    return (
      this.locationCodeData.formControl.value !== '' ||
      this.locationNameData.formControl.value !== '' ||
      this.portCodeData.formControl.value !== '' ||
      this.packageSlicData.formControl.value !== '' ||
      this.locationGroupsData.formControl.value !== '' ||
      this.countryData.formControl.value !== '' ||
      this.regionData.formControl.value !== '' ||
      this.districtData.formControl.value !== '' ||
      this.timeZoneData.ids.length > 0 ||
      this.messagingData.ids.length > 0 ||
      this.apiKeyData.ids.length > 0
    );
  }
}
