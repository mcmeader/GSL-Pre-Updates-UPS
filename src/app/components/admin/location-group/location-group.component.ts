import { SlicePipe } from '@angular/common';
import type { OnInit } from '@angular/core';
import {
  Component,
  DestroyRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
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
import { IonButton, IonIcon, IonRow } from '@ionic/angular/standalone';
import type {
  GetLinkedSitesByGroup,
  LocationGroup,
} from '@models/admin/location-admin.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { STATUS_OPTIONS } from '@shared/shared-constants';
import { TableHeaderComponent } from '@table-components/table-header/table-header.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonUtils } from '@utils/common/common.utils';
import { catchError, forkJoin, map, of, take } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { AddGroupComponent } from './add-group/add-group.component';
import { LinkedSitesComponent } from './linked-sites/linked-sites.component';
import type {
  LocationGroupExcelDataType,
  LocationGroupTableData,
} from './location-group.constants';
import {
  ColumnIds,
  ColumnText,
  DISPLAY_TEXT,
  DISPLAYED_COLUMNS,
  EXCEL_COLUMNS,
  EXCEL_FILE_NAME,
} from './location-group.constants';

@Component({
  selector: 'app-location-group',
  templateUrl: './location-group.component.html',
  styleUrls: ['./location-group.component.scss'],
  imports: [
    IonButton,
    IonIcon,
    IonRow,
    LinkedSitesComponent,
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
    SlicePipe,
    TableHeaderComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class LocationGroupComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly locationService = inject(LocationService);
  private readonly userService = inject(UserService);

  readonly sort = viewChild.required(MatSort);

  readonly COLUMNTEXT = ColumnText;
  readonly CONSTANTS = DISPLAY_TEXT;
  readonly displayedColumns = DISPLAYED_COLUMNS;
  readonly SELECT_ALL_TEXT = STATUS_OPTIONS.ALL_SELECTED;
  readonly SPECIAL_CHARACTERS = SpecialCharacters;

  selectedGroup = signal<LocationGroupTableData | undefined>(undefined);

  locationGroups!: LocationGroup[];
  selectedIndex!: number;
  dataSource = new MatTableDataSource<LocationGroupTableData>([]);
  isDeleteDisabled = true;
  originalLocationGroupTable: LocationGroup[] = [];

  descriptionData = this.commonUtils.createTableColumn(ColumnIds.DESCRIPTION);
  groupData = this.commonUtils.createTableColumn(ColumnIds.GROUP);
  noOfSiteData = this.commonUtils.createTableColumn(ColumnIds.NOOFSITES);

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.getLocationGroup();
          this.clearAllFilters();
        }),
      )
      .subscribe();
  }

  addGroup(): void {
    this.dialog
      .open(AddGroupComponent, {
        minWidth: '16.125rem',
      })
      .afterClosed()
      .subscribe((value) => {
        if (value) {
          this.getLocationGroup();
        }
      });
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(
      this.dataSource,
      this.originalLocationGroupTable as unknown as LocationGroupTableData[],
      [
        this.descriptionData.formControl,
        this.groupData.formControl,
        this.noOfSiteData.formControl,
      ],
    );
  }

  exportExcel(): void {
    const excelData: LocationGroupExcelDataType[] = [];
    const codes$ = this.dataSource.filteredData.map(
      (value: LocationGroupTableData) =>
        this.locationService.getLinkedSitesByGroup(value.code).pipe(take(1)),
    );
    forkJoin(codes$)
      .pipe(
        take(1),
        catchError(() => {
          this.commonUtils.updateBannerType(BANNER_TYPE.DOWNLOAD_UNSUCCESSFUL);
          return of(false);
        }),
      )
      .subscribe((values) => {
        if (values !== false) {
          (values as GetLinkedSitesByGroup[]).forEach(
            (linkedSites, index: number) => {
              linkedSites.response.linkedSitesPerGroup.forEach((linkedSite) => {
                excelData.push({
                  [ColumnText.GROUP]: this.dataSource.filteredData[index]?.code,
                  [ColumnText.DESCRIPTION_COL]:
                    this.dataSource.filteredData[index]?.name,
                  [ColumnText.LINKED_SITES]: linkedSite?.name,
                  [ColumnText.SLIC]: linkedSite?.slic,
                });
              });
            },
          );

          this.commonUtils.exportExcel(
            EXCEL_COLUMNS,
            EXCEL_FILE_NAME,
            excelData,
            ['action', 'version', 'checked', 'id'],
          );
        }
      });
  }

  getLinkedSite(locationGroup: LocationGroupTableData, index: number): void {
    this.selectedIndex = index;
    this.locationService
      .getLinkedSitesByGroup(locationGroup.code)
      .pipe(take(1))
      .subscribe((resp) => {
        this.selectedGroup.set({
          ...locationGroup,
          linkedSites: resp.response?.linkedSitesPerGroup,
        });
      });
  }

  getLocationGroup(): void {
    //Since this call takes a while on initial page load, make sure loading modal shows the whole time

    this.locationService
      .getLocationGroups()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((data) => {
          this.locationGroups = data?.response?.map((group: LocationGroup) => {
            return {
              ...group,
              checked: false,
            };
          });

          this.originalLocationGroupTable = this.locationGroups;
          this.setTableData(this.locationGroups);
          this.sort().sort({
            id: 'siteCount',
            start: 'asc',
            disableClear: true,
          });
        }),
      )
      .subscribe(() => {
        if (this.dataSource.filteredData[0]) {
          this.dataSource.filteredData[0].checked = true;
        }
      });
  }

  search(): void {
    this.commonUtils.searchFilter(
      [this.groupData, this.descriptionData, this.noOfSiteData],
      this.dataSource,
    );
  }

  setTableData(locationGroups: LocationGroup[]): void {
    this.dataSource.data =
      locationGroups as unknown as LocationGroupTableData[];
    this.dataSource.filterPredicate = this.commonUtils.createFilter();
  }

  get isFilterEnabled(): any {
    return (
      this.groupData.formControl.value ||
      this.noOfSiteData.formControl.value ||
      this.descriptionData.formControl.value
    );
  }
}
