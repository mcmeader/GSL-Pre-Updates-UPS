import type { AfterViewInit, OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonRow } from '@ionic/angular/standalone';
import type { UserAdmin } from '@models/admin/user-admin.model';
import type { ShipperConfig } from '@models/sci/shipper-config.model';
import { UserService } from '@services/admin/user/user.service';
import { ErrorhandleService } from '@services/error-handling/error-handle/errorhandle.service';
import { ShipperConfigService } from '@services/sci/shipper-config/shipper-config.service';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import {
  ERROR_TEXT,
  NO_RESULTS,
  SELECT_ALL_TEXT,
  STATUS_OPTIONS,
} from '@shared/shared-constants';
import { TableActionCellComponent } from '@table-components/table-action-cell/table-action-cell.component';
import { TableHeaderComponent } from '@table-components/table-header/table-header.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { LocationPermissionUtils } from '@utils/permissions/location-permissions/location-permissions.utils';
import {
  BehaviorSubject,
  catchError,
  filter,
  mergeMap,
  of,
  switchMap,
  take,
} from 'rxjs';
import { ShipperConfigPopupComponent } from 'src/app/SCI/components/shipper-config/shipper-config-popup/shipper-config-popup.component';
import { ColumnIds, ColumnText, CONSTS } from './shipper-config.constants';

@Component({
  selector: 'app-shipper-config',
  templateUrl: './shipper-config.component.html',
  styleUrl: './shipper-config.component.scss',
  imports: [
    IonRow,
    MatTableModule,
    NoResultsFoundComponent,
    TableActionCellComponent,
    TableHeaderComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class ShipperConfigComponent implements OnInit, AfterViewInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly roleUtils = inject(LocationPermissionUtils);
  private readonly shipperConfigService = inject(ShipperConfigService);
  private readonly userService = inject(UserService);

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
  dataSource = new MatTableDataSource<ShipperConfig>();
  dropdownOpen = [false, false, false];
  edit = false;
  removeLocation = false;
  removeLocationConfirm = false;
  removeUser = false;
  shipperConfigData: ShipperConfig[] = [];
  timeZoneDropDown: Items[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  codeData = this.commonUtils.createTableColumn(ColumnIds.CODE);
  countryData = this.commonUtils.createTableColumn(ColumnIds.ORIGIN_COUNTRY);
  shipperIdData = this.commonUtils.createTableColumn(ColumnIds.SHIPPER_ID);
  slicData = this.commonUtils.createTableColumn(ColumnIds.ORIGIN_SLIC);

  ngAfterViewInit(): void {
    this.dataSource.filterPredicate = this.commonUtils.createFilter();
  }

  ngOnInit(): void {
    this.currentUser = {} as UserAdmin;
    this.dataSource.data = [];

    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user) => !!user),
        switchMap((user) => {
          this.currentUser = user;
          return of(null);
          // return this.getLocationData(user?.locationGroupId || 0);
        }),
      )
      .subscribe();
    this.getShipperConfigData();
  }

  addShipperConfig(): void {
    this.edit = false;
    this.commonUtils.updateBanner(false);
    this.openShipperConfigPopup$({} as ShipperConfig, false);
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(this.dataSource, this.shipperConfigData, [
      this.shipperIdData.formControl,
    ]);
    this.resetSelectDropdowns.next(true);
  }

  editShipperConfiguration(data: ShipperConfig, index: number): void {
    this.editedRecordIndex = index;
    this.commonUtils.updateBanner(false);
    this.openShipperConfigPopup$(data, true);
  }

  openShipperConfigPopup$(profile: ShipperConfig, edit?: boolean) {
    this.dialog
      .open(ShipperConfigPopupComponent, {
        disableClose: true,
        width: '60vw',
        minWidth: '550px',
        data: {
          config: profile,
          edit: edit,
        },
      })
      .afterClosed()
      .pipe(
        mergeMap((data: any) => {
          return data ? of(true) : /* Handle closed early state */ of(false);
        }),
        catchError((error) => {
          return this.errorHandler.handleError<ShipperConfigComponent>(
            error,
            error.error.code,
            'Shipper Config: failed to add config',
          );
        }),
      )
      .subscribe((res) => {
        if (res) {
          this.getShipperConfigData();
        }
      });
  }

  getShipperConfigData(): void {
    this.shipperConfigService
      .getShipperConfig('', this.currentUser?.loginId)
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((resp) => {
        this.dataSource.data = [...resp];
      });
  }

  onRemoveShipperConfig(shipperId: string): void {
    this.commonPopupUtils
      .openWarningModal({
        header: this.CONSTS.REMOVE_SHIPPER_CONFIG,
        body: this.CONSTS.CONFIRM_REMOVE,
        extraText: `Shipper Id: ${shipperId}`,
      })
      .afterClosed()
      .pipe(take(1))
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.shipperConfigService
            .deleteShipperConfig(shipperId)
            .subscribe(() => this.getShipperConfigData());
        }
      });
  }

  search(): void {
    this.commonUtils.searchFilter([this.shipperIdData], this.dataSource);
  }

  onStatusChangeForDropdowns(
    $event: string | boolean | unknown[],
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    this.search();
  }

  get canEditDeleteShipperConfig(): any {
    return true;
  }

  get isAddShipperConfigDisabled(): any {
    const role = this.currentUser?.roleName;
    const permissions = this.roleUtils.canEditLocation(role);
    return permissions;
  }

  get isFilterEnabled(): any {
    return this.shipperIdData.formControl.value !== '';
  }
}
