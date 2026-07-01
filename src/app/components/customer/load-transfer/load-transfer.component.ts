import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject, viewChild } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonIcon, IonRow } from '@ionic/angular/standalone';
import type {
  LoadTransfer,
  LoadTransferRequest,
  LoadTransferResponse,
} from '@models/customer/load-transfer.model';
import { LoadTransferService } from '@services/customer/load-transfer/load-transfer.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TablePaginationComponent } from '@table-components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { TableComponent } from '@table-components/table/table.component';
import { CommonUtils } from '@utils/common/common.utils';
import { BehaviorSubject, filter, map } from 'rxjs';
import { BANNER_TYPE } from '../../banner/banner.constants';
import {
  COLUMN_CONFIG,
  ColumnIds,
  ColumnText,
  CONST,
  EQUIPMENT_TYPE_OPTIONS,
  SORT_OPTIONS,
} from './load-transfer.constants';
import { TransferUldComponent } from './transfer-uld/transfer-uld.component';

@Component({
  selector: 'app-load-transfer',
  imports: [
    FormDatePickerComponent,
    FormSelectComponent,
    IonButton,
    IonCol,
    IonIcon,
    IonRow,
    ReactiveFormsModule,
    TableComponent,
    TableHeaderDropdownComponent,
    TablePaginationComponent,
    TableSearchComponent,
  ],
  templateUrl: './load-transfer.component.html',
  styleUrl: './load-transfer.component.scss',
})
export class LoadTransferComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly _dialog = inject(MatDialog);
  private readonly _fb = inject(FormBuilder);
  private readonly _loadTransferService = inject(LoadTransferService);
  private readonly destroy = inject(DestroyRef);

  readonly childTable = viewChild.required<TableComponent>('childTable');

  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = { ...CONST };
  readonly equipmentTypeOption = EQUIPMENT_TYPE_OPTIONS;
  readonly NO_RESULTS = NO_RESULTS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly ColumnIds = ColumnIds;
  readonly ColumnText = ColumnText;
  transferLoadForm!: FormGroup;
  dropdownOpen = [false, false];
  isFormSubmitted = false;
  maxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  minSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  tableData: LoadTransfer[] = [];

  readonly displayedColumns = Object.values(ColumnIds);
  readonly sortOption = SORT_OPTIONS.sort((a, b) =>
    a?.label
      .toString()
      .toUpperCase()
      .localeCompare(b?.label.toString().toUpperCase()),
  );
  equipmentNumberData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_NUMBER);
  equipmentTypeData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_TYPE);
  loadKeyData = this.createAdminTableColumn(ColumnIds.LOAD_KEY);
  parentUldData = this.createAdminTableColumn(ColumnIds.PARENT_ULD);

  ngOnInit(): void {
    this.initForm();
  }

  getLoads(): void {
    this.isFormSubmitted = true;
    const request = {
      sortCode: this.transferLoadForm.get('sortCode')?.value,
      selectedDate:
        this.commonUtils.getFormattedDate(
          this.transferLoadForm.get('sortDate')?.value,
        ) ?? '',
    };

    this._loadTransferService
      .getLoads(request)
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((data) => {
          const tableData = this.mapDataToGetLoadTransferRequest(data);
          this.tableData = tableData;
          this.childTable().dataSource.data = [...tableData];
        }),
      )
      .subscribe();
  }

  mapDataToGetLoadTransferRequest(data: LoadTransferResponse): LoadTransfer[] {
    return data.response.loads.map((item) => ({
      equipmentNumber: item.data.uldTransferFields.newEquipNumber,
      equipmentType: item.data.uldTransferFields.newEquipType,
      loadKey: item.data.readonlyFields.loadName,
      parentUld: item.parentLoad,
      sortDate: item.data.readonlyFields.sortDate,
      originSort: item.data.uldTransferFields.newEquipType,
      equipmentNumberSecond: item.data.uldTransferFields.newEquipNumber,
      destCountry: item.data.loadTransferFields.destinationCountry,
      destSlic: item.data.loadTransferFields.destinationSlic,
      destSort: item.data.loadTransferFields.destinationSort,
      serviceLevel: item.data.loadTransferFields.serviceLevel,
      id: item.data.readonlyFields.id,
      fromSciLoadsTable: item.fromSciLoadsTable,
    }));
  }

  onStatusChangeForDropdowns(
    $event: string | string[],
    field: TableColumn,
  ): void {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.EQUIPMENT_TYPE) {
      this.equipmentTypeData.formControl.setValue($event as string);
    }
    this.search();
  }

  initForm(): void {
    this.transferLoadForm = this._fb.group({
      sortDate: ['', Validators.compose([Validators.required])],
      sortCode: ['', Validators.compose([Validators.required])],
    });
  }

  search(): void {
    this.commonUtils.searchFilter(
      [this.equipmentNumberData, this.loadKeyData, this.parentUldData],
      this.childTable().dataSource,
      [this.equipmentTypeData],
    );
  }

  transferUld(loadTransfer: LoadTransfer): void {
    this._dialog
      .open(TransferUldComponent, {
        width: '41.56rem',
        disableClose: true,
        data: loadTransfer,
      })
      .afterClosed()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((d) => !!d),
        map((formData) => {
          const request = this.mapDataToLoadTransferRequest(
            formData,
            loadTransfer,
          );

          this._loadTransferService.processLoads(request).subscribe((data) => {
            if (data.code === 200) {
              this.commonUtils.updateBannerType(BANNER_TYPE.API_SUCCESS);
              this.getLoads();
              // const updatedItem = this.updateTable(formData, loadTransfer);
              // const tableData = this.tableData.map((item) =>
              //   item.id === updatedItem.id ? updatedItem : item,
              // );
              // this.tableData = tableData;
              // this.childTable.dataSource.data = [...tableData];
            }
          });
        }),
      )
      .subscribe();
  }

  updateTable(
    data: FormGroup['value'],
    loadTransfer: LoadTransfer,
  ): LoadTransfer {
    return {
      id: loadTransfer.id,
      equipmentNumber: data.equipmentNumber,
      equipmentType: data.equipmentType,
      loadKey: `${data.destCountry} ${data.destSlic} ${data.destSort} ${data.serviceLevel}`,
      parentUld: loadTransfer.parentUld,
      sortDate: data.sortDate,
      originSort: data.originSort,
      equipmentNumberSecond: data.equipmentNumberSecond,
      destCountry: data.destCountry.toUpperCase(),
      destSlic: data.destSlic,
      destSort: data.destSort,
      serviceLevel: data.serviceLevel,
      fromSciLoadsTable: loadTransfer.fromSciLoadsTable,
    };
  }

  mapDataToLoadTransferRequest(
    data: FormGroup['value'],
    loadTransfer: LoadTransfer,
  ): LoadTransferRequest {
    const request: LoadTransferRequest = {
      data: {
        readonlyFields: {
          sortDate: data.sortDate,
          loadName: data.loadName,
          id: loadTransfer.id,
        },
        uldTransferFields: {
          newEquipNumber: data.equipmentNumberSecond,
          newEquipType: data.equipmentType,
        },
        loadTransferFields: {
          destinationCountry: data.destCountry,
          destinationSlic: data.destSlic,
          destinationSort: data.destSort,
          serviceLevel: data.serviceLevel,
        },
      },
      fromSciLoadsTable: loadTransfer.fromSciLoadsTable,
      parentLoad: loadTransfer.parentUld,
    };

    return request;
  }

  private createAdminTableColumn(columnId: string): any {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }
}
