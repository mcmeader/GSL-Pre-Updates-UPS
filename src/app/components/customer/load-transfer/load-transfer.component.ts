import { NgStyle } from '@angular/common';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  ViewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { IonButton, IonCol, IonIcon, IonRow } from '@ionic/angular/standalone';
import { BehaviorSubject, filter, map } from 'rxjs';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import {
  LoadTransfer,
  LoadTransferRequest,
  LoadTransferResponse,
} from 'src/app/core/models/customer/load-transfer.model';
import { LoadTransferService } from 'src/app/core/services/customer/load-transfer/load-transfer.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { DatePickerComponent } from '../../shared/form/components/date-picker/date-picker.component';
import { FormSelectComponent } from '../../shared/form/components/form-select/form-select.component';
import { IMAGE_SRC, NO_RESULTS } from '../../shared/shared-constants';
import { TableHeaderDropdownComponent } from '../../shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { TablePaginationComponent } from '../../shared/table/components/table-pagination/table-pagination.component';
import { TableSearchComponent } from '../../shared/table/components/table-search-component/table-search.component';
import { TableComponent } from '../../shared/table/components/table/table.component';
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
    IonRow,
    IonCol,
    ReactiveFormsModule,
    DatePickerComponent,
    FormSelectComponent,
    TableComponent,
    IonButton,
    IonIcon,
    TableSearchComponent,
    TableHeaderDropdownComponent,
    NgStyle,
    TablePaginationComponent,
  ],
  templateUrl: './load-transfer.component.html',
  styleUrl: './load-transfer.component.scss',
})
export class LoadTransferComponent implements OnInit {
  @ViewChild('childTable') childTable!: TableComponent; // Reference to the child component

  commonUtils = inject(CommonUtils);
  private readonly _dialog = inject(MatDialog);
  private readonly _loadTransferService = inject(LoadTransferService);
  private readonly _fb = inject(FormBuilder);

  readonly SRC = IMAGE_SRC;
  readonly NO_RESULTS = NO_RESULTS;
  readonly CONST = { ...CONST };
  readonly ColumnText = ColumnText;

  readonly ColumnIds = ColumnIds;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly equipmentTypeOption = EQUIPMENT_TYPE_OPTIONS;
  readonly sortOption = SORT_OPTIONS.sort((a, b) =>
    a?.label
      .toString()
      .toUpperCase()
      .localeCompare(b?.label.toString().toUpperCase()),
  );

  tableData: LoadTransfer[] = [];

  // Create column search objects
  createAdminTableColumn(columnId: string) {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  // Create admin table columns
  equipmentNumberData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_NUMBER);
  equipmentTypeData = this.createAdminTableColumn(ColumnIds.EQUIPMENT_TYPE);
  loadKeyData = this.createAdminTableColumn(ColumnIds.LOAD_KEY);
  parentUldData = this.createAdminTableColumn(ColumnIds.PARENT_ULD);

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  dropdownOpen = [false, false];

  minSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() - 1,
  );
  maxSortDate = new Date(
    new Date().getFullYear(),
    new Date().getMonth(),
    new Date().getDate() + 3,
  );
  readonly destroy = inject(DestroyRef);
  transferLoadForm!: FormGroup;
  isFormSubmitted = false;

  ngOnInit() {
    this.initForm();
  }

  initForm() {
    this.transferLoadForm = this._fb.group({
      sortDate: ['', Validators.compose([Validators.required])],
      sortCode: ['', Validators.compose([Validators.required])],
    });
  }

  getLoads() {
    this.isFormSubmitted = true;
    const request = {
      sortCode: this.transferLoadForm.get('sortCode')?.value,
      selectedDate: this.commonUtils.getFormattedDate(
        this.transferLoadForm.get('sortDate')?.value,
      ),
    };

    this._loadTransferService
      .getLoads(request)
      .pipe(
        takeUntilDestroyed(this.destroy),
        map((data) => {
          const tableData = this.mapDataToGetLoadTransferRequest(data);
          this.tableData = tableData;
          this.childTable.dataSource.data = [...tableData];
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

  /**
   * Triggers when a dropdown option is checked/unchecked
   *
   * @param {*} $event
   * @param {AdminTableColumn} field
   * @memberof OutboundScanTableComponent
   */
  onStatusChangeForDropdowns($event: string | string[], field: TableColumn) {
    field.ids[0] = $event as unknown as Items;
    if (field.itemId === ColumnIds.EQUIPMENT_TYPE) {
      this.equipmentTypeData.formControl.setValue($event as string);
    }
    this.search();
  }

  search() {
    this.commonUtils.searchFilter(
      [this.equipmentNumberData, this.loadKeyData, this.parentUldData],
      this.childTable.dataSource,
      [this.equipmentTypeData],
    );
  }

  transferUld(loadTransfer: LoadTransfer) {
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
}
