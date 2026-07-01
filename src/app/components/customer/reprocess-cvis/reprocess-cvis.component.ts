import type { OnInit } from '@angular/core';
import { Component, inject, viewChild } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormControl,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import type { Items } from '@common-models/items.model';
import type { TableColumn } from '@common-models/table-column.model';
import { SpecialCharacters } from '@enums/special-characters.enum';
import {
  IonButton,
  IonCol,
  IonItem,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonRow,
} from '@ionic/angular/standalone';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { NO_RESULTS } from '@shared/shared-constants';
import { TableHeaderDropdownComponent } from '@table-components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '@table-components/table-search-component/table-search.component';
import { TableComponent } from '@table-components/table/table.component';
import { CommonUtils } from '@utils/common/common.utils';
import { BehaviorSubject } from 'rxjs';
import type { ReProcessCVIS } from './reprocess-cvis.constants';
import {
  COLUMN_CONFIG,
  CONST,
  ColumnIds,
  ColumnText,
  MOCK_TABLE_CONST,
  SORTS_TYPE,
  SORT_OPTIONS,
} from './reprocess-cvis.constants';

@Component({
  selector: 'app-reprocess-cvis',
  imports: [
    FormDatePickerComponent,
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonItem,
    IonLabel,
    IonRadio,
    IonRadioGroup,
    IonRow,
    ReactiveFormsModule,
    TableComponent,
    TableHeaderDropdownComponent,
    TableSearchComponent,
  ],
  templateUrl: './reprocess-cvis.component.html',
  styleUrl: './reprocess-cvis.component.scss',
})
export class ReprocessCvisComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  private readonly _fb = inject(FormBuilder);

  readonly childTable = viewChild.required<TableComponent>('childTable');

  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly CONST = { ...CONST };
  readonly NO_RESULTS = NO_RESULTS;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly tableData = MOCK_TABLE_CONST;

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  readonly ColumnIds = ColumnIds;
  readonly ColumnText = ColumnText;
  reprocessCVIS!: FormGroup;
  currDate = new Date();
  dropdownOpen = [false, false, false];
  selectedUldNumber = '';

  readonly displayedColumns = Object.values(ColumnIds);
  readonly sortOption = structuredClone(SORT_OPTIONS);
  readonly uldTypes = structuredClone(SORT_OPTIONS);
  loadChartData = this.createAdminTableColumn(ColumnIds.LOAD_CHART);
  loadCreateData = this.createAdminTableColumn(ColumnIds.LOAD_CREATE_DATE);
  loadKeyData = this.createAdminTableColumn(ColumnIds.LOAD_KEY);
  movementData = this.createAdminTableColumn(ColumnIds.MOVEMENT);
  originSortData = this.createAdminTableColumn(ColumnIds.ORIGIN_SORT);
  sealNumberData = this.createAdminTableColumn(ColumnIds.SEAL_NUMBER);
  uldLooseCountData = this.createAdminTableColumn(ColumnIds.ULD_LOOSE_COUNT);
  uldNumberData = this.createAdminTableColumn(ColumnIds.ULD_NUMBER);
  uldTypeData = this.createAdminTableColumn(ColumnIds.ULD_TYPE);

  ngOnInit(): void {
    this.initForm();
  }

  getSort(sort: string): string {
    switch (sort) {
      case SORTS_TYPE.SUNRISE:
        return 'S';
      case SORTS_TYPE.MORNING:
        return 'M';
      case SORTS_TYPE.DAY:
        return 'D';
      case SORTS_TYPE.TWILIGHT:
        return 'T';
      case SORTS_TYPE.NIGHT:
        return 'N';
      case SORTS_TYPE.PRELOAD:
        return 'P';
      case SORTS_TYPE.LOCAL:
        return 'L';
      case SORTS_TYPE.AFTERNOON:
        return 'A';
      default:
        return '';
    }
  }

  initForm(): void {
    this.reprocessCVIS = this._fb.group({
      percentFull: [
        '',
        [Validators.required, Validators.min(1), Validators.max(100)],
      ],
    });
  }

  search(): void {
    this.commonUtils.searchFilter(
      [
        this.uldNumberData,
        this.sealNumberData,
        this.loadKeyData,
        this.loadChartData,
        this.movementData,
        this.uldLooseCountData,
        this.loadCreateData,
      ],
      this.childTable()?.dataSource,
      [this.uldTypeData, this.originSortData],
    );
  }

  onStatusChangeForDropdowns(
    $event: string | string[],
    field: TableColumn,
  ): void {
    field.ids[0] = $event as unknown as Items;
    switch (field.itemId) {
      case ColumnIds.ULD_TYPE:
        this.uldTypeData.formControl.setValue($event as string);
        break;
      case ColumnIds.ORIGIN_SORT:
        this.originSortData.formControl.setValue($event as string);
        break;
      default:
        break;
    }
    this.search();
  }

  submit(): void {
    const tableData =
      (this.childTable()?.dataSource?.data as ReProcessCVIS[]) || [];
    const index = tableData.findIndex(
      (item: ReProcessCVIS) => item.uldNumber === this.selectedUldNumber,
    );
    tableData.splice(index, 1);
    const childTable = this.childTable();
    if (childTable?.dataSource) {
      childTable.dataSource.data = [...tableData];
    }
    this.reprocessCVIS.reset();
  }

  private createAdminTableColumn(columnId: string): any {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }
}
