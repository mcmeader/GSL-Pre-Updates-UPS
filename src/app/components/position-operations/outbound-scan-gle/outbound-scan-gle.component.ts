import { DatePipe } from '@angular/common';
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
import type { ModalFormValue } from '@common-models/data.model';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonIcon, IonRow } from '@ionic/angular/standalone';
import type {
  CloseULORequest,
  GetOutboundGLEResponse,
  OpenULORequest,
  OutboundScan,
} from '@models/position-operations/outbound-gle.model';
import { UserService } from '@services/admin/user/user.service';
import { OutboundGLEService } from '@services/position-operations/outbound-gle/outbound-gle.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { NoResultsFoundComponent } from '@shared/no-results-found/no-results-found.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { ExcelIconComponent } from '@table-components/table-header/excel-icon/excel-icon.component';
import { FilterIconComponent } from '@table-components/table-header/filter-icon/filter-icon.component';
import { NewItemIconComponent } from '@table-components/table-header/new-item-icon/new-item-icon.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { CommonUtils } from '@utils/common/common.utils';
import { BehaviorSubject, map } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { AddEditUldModalComponent } from 'src/app/components/position-operations/outbound-scan-gle/add-edit-uld-modal/add-edit-uld-modal.component';
import { CloseUldModalComponent } from 'src/app/components/position-operations/outbound-scan-gle/close-uld-modal/close-uld-modal.component';
import { OutboundScanGleModalComponent } from 'src/app/components/position-operations/outbound-scan-gle/outbound-scan-gle-modal/outbound-scan-gle-modal.component';
import { TransferUldModalComponent } from 'src/app/components/position-operations/outbound-scan-gle/transfer-uld-modal/transfer-uld-modal.component';
import {
  ColumnIds,
  ColumnText,
  CONST,
  EQUIPMENT_TYPE_OPTIONS,
  EXCEL_FILE_NAME,
  SORT_OPTIONS,
  SORTS_TYPES,
  TABLE_TYPE_OPTIONS,
} from './outbound-scan-gle.constant';

@Component({
  selector: 'app-outbound-scan-gle',
  templateUrl: './outbound-scan-gle.component.html',
  styleUrls: ['./outbound-scan-gle.component.scss'],
  imports: [
    DatePipe,
    ExcelIconComponent,
    FilterIconComponent,
    FormDatePickerComponent,
    IonCol,
    IonIcon,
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
    NewItemIconComponent,
    NoResultsFoundComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
})
export class OutboundScanGleComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly _dialog = inject(MatDialog);
  private readonly _outboundGLEService = inject(OutboundGLEService);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly outboundGleService = inject(OutboundGLEService);
  private readonly userService = inject(UserService);

  readonly COLUMNTEXT = ColumnText;
  readonly CONST = { ...CONST };
  readonly equipmentTypeOption = EQUIPMENT_TYPE_OPTIONS;
  readonly NO_RESULTS = NO_RESULTS;
  readonly sortOption = SORT_OPTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly typeOption = TABLE_TYPE_OPTIONS;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  draftRequestBody: any;
  sortDate!: Date | null;
  dataSource = new MatTableDataSource<OutboundScan>();
  date: Date = new Date();
  dropdownOpen = [false, false, false, false];
  maxDate: Date = new Date(
    this.date.getFullYear(),
    this.date.getMonth(),
    this.date.getDate() + 7,
  );
  minDate: Date = new Date(
    this.date.getFullYear(),
    this.date.getMonth(),
    this.date.getDate() - 30,
  );

  readonly displayedColumns = Object.values(ColumnIds);
  createSortData = this.createAdminTableColumn(ColumnIds.CREATE_SORT_DATE);
  equipmentNumberData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_NUMBER);
  equipmentTypeData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_TYPE);
  loadChartData = this.createAdminTableColumn(ColumnIds.LOAD_CHART);
  loadNameData = this.createAdminTableColumn(ColumnIds.LOAD_NAME);
  movementData = this.createAdminTableColumn(ColumnIds.MOVEMENT);
  parentUldData = this.createAdminTableColumn(ColumnIds.PARENT_ULD);
  sealNumberData = this.createAdminTableColumn(ColumnIds.SEAL_NUMBER);
  sortData = this.createAdminTableColumn(ColumnIds.SORT);
  typeData = this.createAdminTableColumn(ColumnIds.TYPE);

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map(() => {
          this.resetState();
          this.getOpenULOs();
          this.dataSource.filterPredicate = this.createFilter();
        }),
      )
      .subscribe();
  }
  resetState() {
    this.dataSource.data = [];
    this.sortDate = null;
    this.clearAllFilters();
  }

  getOpenULOs() {
    this._outboundGLEService
      .getOpenULOs()
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((data: GetOutboundGLEResponse) => {
          this.dataSource.data = this.mapToDatasource(data);
        }),
      )
      .subscribe();
  }

  mapToDatasource(data: GetOutboundGLEResponse): OutboundScan[] {
    const tableData: OutboundScan[] = [];
    data?.response?.ulos.forEach((dat) => {
      const origin = dat.loadKey.origin;
      const isQualifierIncluded = origin.sortCode?.length == 2;
      let sort: string;
      if (dat.loadKey.discriminator == 'INTERNATIONAL') {
        if (isQualifierIncluded) {
          sort = `${origin.sortCode}`;
        } else {
          sort = `${origin.sortCode}${origin.qualifier || ''}`;
        }
      } else {
        sort = origin.sortCode;
      }

      const outboundData: OutboundScan = {
        id: dat.id,
        createSortDate: this.commonUtils
          .getDateFromString(dat.sortDate)
          .toLocaleString(),
        equipmentNumber: dat.loadKey.uld.number,
        equipmentType: dat.loadKey.uld.type,
        sealNumber: dat.loadKey.uld.seal,
        sort,
        loadName: dat.loadKey.loadName,
        loadChart: dat.loadKey.loadChart,
        movement: dat.loadKey.movement.mvmtNum,
        parentUld: dat.parentUld,
        type: dat.loadKey.loadType,
        positionBay: dat.loadKey.position.bay,
        positionBelt: dat.loadKey.position.belt,
        uldCount: dat.uldCount,
        losseCount: dat.losseCount,
        rawUlo: dat,
      };

      tableData.push(outboundData);
    });
    return tableData;
  }

  private createFilter(): (data: OutboundScan, filter: string) => boolean {
    return (data: OutboundScan, filter: string) => {
      const filters = JSON.parse(filter);

      return Object.keys(filters).every((filterKey) => {
        //Allows opening of row if filters are applied already
        if (filters[filterKey] === '') {
          return true;
        }
        return this.filterByColumn(filterKey, data, filters);
      });
    };
  }

  private filterByColumn(
    filterKey: string,
    data: OutboundScan,
    filters: OutboundScan,
  ) {
    switch (filterKey) {
      case ColumnIds.CREATE_SORT_DATE:
        if (filters.createSortDate !== '') {
          const filteredStartDate = new Date(filters.createSortDate);
          const dataDate = new Date(data.createSortDate);
          if (dataDate.getTime() === filteredStartDate.getTime()) {
            return true;
          }
        }
        return false;
      case ColumnIds.EQUIPMENT_TYPE:
      case ColumnIds.SORT:
      case ColumnIds.TYPE: {
        const value = filters[filterKey];
        const rowValue = data[filterKey];
        const searchData = rowValue?.toString().toLowerCase() || '';
        const searchValue = value?.toString().toLowerCase();
        if (searchValue) {
          return searchValue.includes(searchData);
        }
        return searchData.includes(searchValue);
      }
      default:
        return this.setDefaults(filters, data, filterKey);
    }
  }

  private setDefaults(
    filters: OutboundScan,
    data: OutboundScan,
    filterKey: string,
  ) {
    const value = filters[filterKey as keyof OutboundScan];
    const rowValue = data[filterKey as keyof OutboundScan];
    const searchData = rowValue?.toString().toLowerCase() ?? '';
    const searchValue = value?.toString().toLowerCase();
    return searchData.includes(searchValue ?? '');
  }

  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case ColumnIds.EQUIPMENT_TYPE:
        this.equipmentTypeData.formControl.setValue($event as string);
        break;
      case ColumnIds.SORT:
        this.sortData.formControl.setValue($event as string);
        break;
      case ColumnIds.TYPE:
        this.typeData.formControl.setValue($event as string);
        break;
      default:
        break;
    }
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [
        this.equipmentNumberData,
        this.sealNumberData,
        this.createSortData,
        this.loadNameData,
        this.loadChartData,
        this.movementData,
        this.parentUldData,
      ],
      this.dataSource,
      [this.equipmentTypeData, this.sortData, this.typeData],
    );
  }

  clearAllFilters() {
    this.commonUtils.clearAllFilters(this.dataSource, this.dataSource.data, [
      this.equipmentNumberData.formControl,
      this.equipmentTypeData.formControl,
      this.sealNumberData.formControl,
      this.createSortData.formControl,
      this.sortData.formControl,
      this.loadNameData.formControl,
      this.loadChartData.formControl,
      this.movementData.formControl,
      this.parentUldData.formControl,
      this.typeData.formControl,
    ]);
    this.resetSelectDropdowns.next(true);
  }

  get isFilterEnabled() {
    return (
      this.equipmentNumberData.formControl.value !== '' ||
      this.equipmentTypeData.formControl.value !== '' ||
      this.sealNumberData.formControl.value !== '' ||
      this.createSortData.formControl.value !== '' ||
      this.sortData.formControl.value !== '' ||
      this.loadNameData.formControl.value !== '' ||
      this.loadChartData.formControl.value !== '' ||
      this.movementData.formControl.value !== '' ||
      this.parentUldData.formControl.value !== '' ||
      this.typeData.formControl.value !== ''
    );
  }

  getSort(outboundScan: OutboundScan): string {
    switch (outboundScan.sort) {
      case SORTS_TYPES.SUNRISE:
        return 'S';
      case SORTS_TYPES.MORNING:
        return 'M';
      case SORTS_TYPES.DAY:
        return 'D';
      case SORTS_TYPES.TWILIGHT:
        return 'T';
      case SORTS_TYPES.NIGHT:
        return 'N';
      case SORTS_TYPES.PRELOAD:
        return 'P';
      case SORTS_TYPES.LOCAL:
        return 'L';
      case SORTS_TYPES.AFTERNOON:
        return 'A';
      default:
        return '';
    }
  }

  exportExcel(): void {
    const filteredData = this.dataSource.filteredData.map((dat) => {
      return {
        equipmentNumber: dat.equipmentNumber,
        equipmentType: dat.equipmentType,
        sealNumber: dat.sealNumber,
        createSortDate: dat.createSortDate,
        sort: dat.sort,
        loadName: dat.loadName,
        loadChart: dat.loadChart,
        movement: dat.movement,
        parentUld: dat.parentUld,
        type: dat.type,
      };
    });

    this.commonUtils.exportExcel(
      Object.values(ColumnText),
      EXCEL_FILE_NAME,
      filteredData,
    );
  }

  openTransferUldModal(ulo: any) {
    this.dialog
      .open(TransferUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        data: {
          ulo,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.transfer && resp?.res?.code === 200) {
          this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
          this.getOpenULOs();
        }
      });
  }

  addTransferRow(transfer: OutboundScan) {
    const newRow = {
      ...transfer,
      sealNumber: '',
      createSortDate: '',
      sort: '',
      loadName: '',
      loadChart: '',
      movement: '',
      parentUld: '',
      type: '',
    };
    const tableData = this.dataSource.data;
    tableData.unshift(newRow);
    this.dataSource.data = [...tableData];
  }

  addNewUldModal() {
    const sort =
      (this.sortData?.formControl as FormControl).value[0] ||
      SORT_OPTIONS[0]?.id;
    this.dialog
      .open(AddEditUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: {
          formData: {
            sortDate: this.sortDate,
            sort: sort === 'n' ? null : sort,
          },
          currentStep: 1,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.newUldRow) {
          this.addNewUldRow(resp.newUldRow, resp.newUldRequest);
        }
      });
  }

  addNewUldRow(uldData: ModalFormValue, newUldRequest?: OpenULORequest) {
    const newRow = {
      ...uldData,
      sealNumber: newUldRequest?.loadKey.uld.seal,
      createSortDate: newUldRequest?.sortDate,
      loadName: newUldRequest?.loadKey.loadName,
      loadChart: newUldRequest?.loadKey.loadChart,
      parentUld: '',
      type: newUldRequest?.loadKey.loadType,
      rawUlo: newUldRequest,
    };
    const tableData = this.dataSource.data;
    tableData.unshift(newRow);
    this.dataSource.data = [...tableData];

    this.draftRequestBody = newUldRequest;

    this.openOutboundPopup(newRow, true);
  }

  openOutboundPopup(equipment: OutboundScan, dialogForNewUlo: boolean) {
    this._dialog
      .open(OutboundScanGleModalComponent, {
        width: '35.75rem',
        panelClass: 'dialog-offset-viewport',
        disableClose: true,
        data: {
          equipment: equipment,
          draftRequestBody: this.draftRequestBody,
          outboundScan: true,
          dialogForNewUlo: dialogForNewUlo,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp) {
          this._outboundGLEService
            .getOpenULOs()
            .pipe(
              takeUntilDestroyed(this.destroy),
              map((data: GetOutboundGLEResponse) => {
                this.dataSource.data = this.mapToDatasource(data);
              }),
            )
            .subscribe();
        }
      });
  }

  editUldModal(outboundScan: OutboundScan, index: number) {
    this.dialog
      .open(AddEditUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: {
          isEditMode: true,
          formData: {
            ...outboundScan,
            load: outboundScan.loadName,
            sortDate: new Date(outboundScan.createSortDate),
          },
          currentStep: 3,
          tableData: outboundScan,
          index,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.editUld) {
          this.setEditedDataToTable(resp, outboundScan, index);
        }
      });
  }

  setEditedDataToTable(
    data: ModalFormValue,
    rowData: OutboundScan,
    index: number,
  ) {
    const editUld = data?.editUld;
    const editedData = {
      ...rowData,
      ...editUld,
      sealNumber: editUld?.sealControl ?? rowData?.sealNumber,
      createSortDate: editUld?.sortDate,
      loadName: editUld?.load,
    };
    const tableData = this.dataSource.data;
    tableData[index] = editedData;
    this.dataSource.data = [...tableData];
  }

  closeUld(outboundScan: OutboundScan, index: number) {
    const fallbackDate = new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    }).format(new Date());

    // Adding it to debug if necessary
    if (!outboundScan?.createSortDate) {
      console.warn(
        'Missing createSortDate in outboundScan load:',
        outboundScan,
      );
    }

    const safeOutboundScan = {
      ...outboundScan,
      createSortDate: outboundScan.createSortDate || fallbackDate,
    };

    this.dialog
      .open(CloseUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        autoFocus: false,
        data: {
          rowData: safeOutboundScan,
          index,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp?.delete) {
          this.deleteUld(resp.index, outboundScan, resp.percentage);
        }
      });
  }

  deleteUld(_index: number, outboundScan: OutboundScan, percentage: string) {
    const request: CloseULORequest = {
      percentFull: Number(percentage),
      uloId: outboundScan.id,
    };
    this.outboundGleService.closeUlo(request).subscribe((data) => {
      if (data.code === 200) {
        this.getOpenULOs();
        this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
      }
    });
  }

  private createAdminTableColumn(columnId: string) {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }
}
