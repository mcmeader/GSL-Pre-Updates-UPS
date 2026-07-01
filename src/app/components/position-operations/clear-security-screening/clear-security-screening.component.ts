import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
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
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonIcon } from '@ionic/angular/standalone';
import { UserService } from '@services/admin/user/user.service';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { TableDropdownStatusComponent } from '@table-components/table-dropdown-status/table-dropdown-status.component';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonUtils } from '@utils/common/common.utils';
import { DataUtils } from '@utils/data/data.utils';
import { BehaviorSubject } from 'rxjs';
import { STATUS_OPTIONS } from '../intercept-summary/intercept-summary.constant';
import {
  ColumnIds,
  ColumnText,
  CONST,
  EXCEL_FILE_NAME,
} from './clear-security-screening.constant';
import type { ClearSecurityScreening } from './clear-security-screening.model';
import { NewSecurityScreeningModalComponent } from './new-security-screening-modal/new-security-screening-modal.component';
import { SecurityScreeningFormComponent } from './security-screening-form/security-screening-form.component';

@Component({
  selector: 'app-clear-security-screening',
  templateUrl: './clear-security-screening.component.html',
  styleUrls: ['./clear-security-screening.component.scss'],
  imports: [
    IonIcon,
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
    SecurityScreeningFormComponent,
    TableDropdownStatusComponent,
    TableHeaderDropdownComponent,
    TableSearchComponent,
  ],
})
export class ClearSecurityScreeningComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);
  commonUtils = inject(CommonUtils);
  private dataUtils = inject(DataUtils);
  private dialog = inject(MatDialog);
  private userService = inject(UserService);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly STATUS_OPTIONS = STATUS_OPTIONS;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  dataSource = new MatTableDataSource<ClearSecurityScreening>();
  dropdownOpen = [false, false, false];
  lastSubmission: ClearSecurityScreening | null = null;
  screeningMethodOption: Items[] = [];
  screeningTypeOption: Items[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  screenerIdData = this.createAdminTableColumn(ColumnIds.SCREENER_ID);
  screeningMethodData = this.createAdminTableColumn(ColumnIds.SCREENING_METHOD);
  screeningTypeData = this.createAdminTableColumn(ColumnIds.SCREENING_TYPE);
  secondaryScreeningData = this.commonUtils.createTableColumn(
    ColumnIds.SECONDARY_SCREENING,
  );
  trackingNumberData = this.createAdminTableColumn(ColumnIds.TRACKING_NUMBER);

  createAdminTableColumn(columnId: string): TableColumn {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  ngOnInit(): void {
    this.setTableData();
    this.setTableFilterOption();
    this.dataSource.filterPredicate = this.commonUtils.createFilter();
    this.subscribes();
  }

  addSecurityScreen(clearSecurityScreening: ClearSecurityScreening): void {
    const tableData = this.dataSource.data;

    tableData.push(clearSecurityScreening);
    this.dataSource.data = [...tableData];
    this.setTableFilterOption();
  }

  clearAllFilters(): void {
    this.commonUtils.clearAllFilters(this.dataSource, this.dataSource.data, [
      this.trackingNumberData.formControl,
      this.screeningTypeData.formControl,
      this.screeningMethodData.formControl,
      this.screenerIdData.formControl,
      this.secondaryScreeningData.formControl,
    ]);
    this.resetSelectDropdowns.next(true);
  }

  exportExcel(): void {
    this.commonUtils.exportExcel(
      Object.values(ColumnText),
      EXCEL_FILE_NAME,
      this.dataSource.filteredData,
    );
  }

  newSecurityScreen(): void {
    this.dialog
      .open(NewSecurityScreeningModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: this.lastSubmission
          ? {
              screeningMethod: this.lastSubmission.screeningMethod,
            }
          : null,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp && resp?.newSecuirtyScreen) {
          this.lastSubmission = resp?.newSecuirtyScreen;
          this.addSecurityScreen(resp.newSecuirtyScreen);
        }
      });
  }

  resetState(): void {
    this.dataSource.data = [];
    this.screenerIdData.formControl.setValue('');
    this.clearAllFilters();
  }

  search(): void {
    this.commonUtils.searchFilter(
      [this.trackingNumberData, this.screenerIdData],
      this.dataSource,
      [
        this.screeningTypeData,
        this.screeningMethodData,
        this.secondaryScreeningData,
      ],
    );
  }

  onStatusChangeForDropdowns(
    $event: string | boolean | unknown[],
    field: TableColumn,
  ) {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case ColumnIds.SCREENING_TYPE:
        this.screeningTypeData.formControl.setValue($event);
        break;
      case ColumnIds.SCREENING_METHOD:
        this.screeningMethodData.formControl.setValue($event);
        break;

      default:
        break;
    }

    this.search();
  }

  setTableData(): void {
    this.dataSource.data = [];
  }

  setTableFilterOption(): void {
    this.dataSource.data.forEach((item) => {
      const isScreeningTypeAdded = this.screeningTypeOption.find(
        (i) => i.id === item.screeningType,
      );
      if (!isScreeningTypeAdded) {
        this.screeningTypeOption.push({
          id: item.screeningType,
          selected: true,
        });
      }

      const isScreeningMethodAdded = this.screeningMethodOption.find(
        (i) => i.id === item.screeningMethod,
      );
      if (!isScreeningMethodAdded) {
        this.screeningMethodOption.push({
          id: item.screeningMethod,
          selected: true,
        });
      }
    });
  }

  subscribes(): void {
    this.dataUtils.newSecurityScreen$
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((resp) => {
        if (resp && resp?.newSecurityScreen) {
          this.addSecurityScreen(resp.newSecurityScreen);
        }
      });

    this.userService
      .getCurrentUser$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe();
  }

  get isFilterEnabled(): any {
    return (
      this.trackingNumberData.formControl.value !== '' ||
      this.screeningTypeData.formControl.value !== '' ||
      this.screeningMethodData.formControl.value !== '' ||
      this.screenerIdData.formControl.value !== '' ||
      this.secondaryScreeningData.ids.length > 0
    );
  }
}
