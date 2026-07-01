import type { OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Component, DestroyRef, inject, input, output } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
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
import { SpecialCharacters } from '@enums/special-characters.enum';
import {
  IonButton,
  IonIcon,
  IonInput,
  IonItem,
  IonRow,
} from '@ionic/angular/standalone';
import type {
  GetLocationProfile,
  LocationGroup,
  LocationProfile,
} from '@models/admin/location-admin.model';
import type { UserAdmin } from '@models/admin/user-admin.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { VALIDATION_MESSAGE } from '@shared/shared-constants';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { LocationProfilePopupComponent } from '../../location-admin/location-profile-popup/location-profile-popup.component';
import type {
  LinkedSite,
  LocationGroupTableData,
} from '../location-group.constants';
import {
  ColumnIds,
  ColumnText,
  DISPLAY_TEXT,
  GROUP_WARNING_MODAL,
} from '../location-group.constants';
import { CONST, DISPLAYED_COLS, TABLE_COLS } from './linked-sites.constants';

@Component({
  selector: 'app-linked-sites',
  templateUrl: './linked-sites.component.html',
  styleUrls: ['./linked-sites.component.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonIcon,
    IonInput,
    IonItem,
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
    MatSort,
    MatTable,
    NoResultsFoundComponent,
    TableSearchComponent,
  ],
})
export class LinkedSitesComponent implements OnInit, OnChanges {
  readonly commonUtils = inject(CommonUtils);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly userService = inject(UserService);
  private dialog = inject(MatDialog);
  private locationService = inject(LocationService);

  readonly group = input.required<LocationGroupTableData | undefined>();
  readonly isDeleteDisabled = input(true);

  readonly linkSiteChanges = output<void>();

  readonly COLUMNTEXT = ColumnText;
  readonly CONSTANTS = {
    ...DISPLAY_TEXT,
    ...VALIDATION_MESSAGE,
    ...GROUP_WARNING_MODAL,
    ...CONST,
  };
  readonly DISPLAYED_COLS = DISPLAYED_COLS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly TABLE_COLUMNS = TABLE_COLS;

  currentUser!: UserAdmin;
  dataSource!: MatTableDataSource<LocationGroupTableData>;
  groupReturnState!: {
    code: string;
    name: string;
  };
  linkedSiteDataSource!: MatTableDataSource<LinkedSite>;
  activeTextBox = '';
  isEditMode = false;
  isTextChanged = false;
  originalLinkSitesTable: LinkedSite[] = [];
  sortAddedAsc = false;

  sitesData = this.commonUtils.createTableColumn(ColumnIds.GROUP);
  slicData = this.commonUtils.createTableColumn(ColumnIds.SLIC);

  ngOnChanges(changes: SimpleChanges): void {
    if (!changes.group?.firstChange && changes.group?.currentValue) {
      this.dataSource.data = [{ ...changes.group.currentValue }];
      this.linkedSiteDataSource.data = [
        ...changes.group.currentValue.linkedSites,
      ];
      this.originalLinkSitesTable = changes.group.currentValue.linkedSites;
      this.isEditMode = false;
      this.createReturnState(changes.group.currentValue);
    }
  }

  ngOnInit(): void {
    this.createReturnState(this.group());
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((user) => {
          this.currentUser = user;
          const groupData = [{ ...(this.group() as LocationGroupTableData) }];
          this.dataSource = new MatTableDataSource(groupData);
          const group = this.group();
          this.linkedSiteDataSource = new MatTableDataSource(
            group?.linkedSites,
          );
          this.originalLinkSitesTable = (
            group as LocationGroupTableData
          ).linkedSites;
          this.linkedSiteDataSource.filterPredicate =
            this.commonUtils.createFilter();
        }),
      )
      .subscribe();
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(
      this.linkedSiteDataSource,
      this.originalLinkSitesTable,
      [this.sitesData.formControl, this.slicData.formControl],
    );
  }

  clearText(field: keyof LocationGroupTableData, index: number): void {
    if (this.dataSource.data[index]) {
      this.dataSource.data[index][field] = '' as never;
    }
  }

  createReturnState(group: LocationGroupTableData | undefined): void {
    this.isTextChanged = false;
    this.groupReturnState = {
      code: group?.code || '',
      name: group?.name || '',
    };
  }

  locationProfile(data: LocationGroupTableData): void {
    if (data?.code) {
      this.locationService
        .getLocationProfile(data.code)
        .pipe(take(1))
        .subscribe((locationInfo: GetLocationProfile) => {
          this.openProfile(locationInfo.response);
        });
    }
  }

  onCodeChange(change: string): void {
    this.isTextChanged = this.groupReturnState.code != change;
  }

  onDelete(groupName: string, index: number): void {
    this.commonPopupUtils
      .openWarningModal({
        header: this.CONSTANTS.HEADER,
        body: this.CONSTANTS.BODY,
        extraText: groupName,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.locationService
            .deleteLocationGroup(
              this.dataSource.data[index] as unknown as LocationGroup,
              this.currentUser?.loginId,
            )
            .pipe(take(1))
            .subscribe(() => {
              this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
              this.linkSiteChanges.emit();
            });
        }
      });
  }

  onNameChange(change: string): void {
    this.isTextChanged = this.groupReturnState.name != change;
  }

  openProfile(locationProfile: LocationProfile): void {
    this.dialog.open(LocationProfilePopupComponent, {
      disableClose: true,
      data: { profile: locationProfile, edit: true },
    });
  }

  preventSpecialCharacters(event: KeyboardEvent): boolean {
    return this.commonUtils.preventSpecialCharacters(
      event,
      SpecialCharacters.LINKED_SITES,
    );
  }

  refresh(): void {
    this.isEditMode = false;
    if (this.group) {
      this.dataSource.data = [{ ...(this.group() as LocationGroupTableData) }];
    }
  }

  save(group: LocationGroupTableData): void {
    this.isEditMode = false;
    const payload = {
      id: group.id,
      version: group.version,
      code: group.code,
      name: group.name,
    };

    this.locationService
      .updateLocationGroup(this.group()?.code ?? '', payload)
      .pipe(
        take(1),
        map((res) => {
          if (
            res?.code === 200 &&
            res?.response === 'Location Group updated successfully'
          ) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
            this.linkSiteChanges.emit();
            this.createReturnState({
              ...(this.group() as LocationGroupTableData),
              code: payload.code,
              name: payload.name,
            });
            this.refresh();
          }
        }),
      )
      .subscribe();
  }

  search(): void {
    this.commonUtils.searchFilter(
      [this.sitesData, this.slicData],
      this.linkedSiteDataSource,
    );
  }
}
