import { Component, inject, OnInit, ViewChild } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  IonButton,
  IonCol,
  IonItem,
  IonLabel,
  IonRadio,
  IonRadioGroup,
  IonRow,
} from '@ionic/angular/standalone';
import { BehaviorSubject } from 'rxjs';
import { SpecialCharacters } from 'src/app/core/enums';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { DatePickerComponent } from '../../shared/form/components/date-picker/date-picker.component';
import { FormInputFieldComponent } from '../../shared/form/components/form-input-field/form-input-field.component';
import { IMAGE_SRC, NO_RESULTS } from '../../shared/shared-constants';
import { TableHeaderDropdownComponent } from '../../shared/table/components/table-header-dropdown/table-header-dropdown.component';
import { TableSearchComponent } from '../../shared/table/components/table-search-component/table-search.component';
import { TableComponent } from '../../shared/table/components/table/table.component';
import {
  COLUMN_CONFIG,
  ColumnIds,
  ColumnText,
  CONST,
  MOCK_TABLE_CONST,
  ReProcessCVIS,
  SORT_OPTIONS,
  SORTS_TYPE,
} from './reprocess-cvis.constants';

@Component({
  selector: 'app-reprocess-cvis',
  imports: [
    IonRow,
    IonCol,
    ReactiveFormsModule,
    TableComponent,
    IonButton,
    TableSearchComponent,
    TableHeaderDropdownComponent,
    DatePickerComponent,
    IonRadioGroup,
    IonRadio,
    FormsModule,
    IonItem,
    IonLabel,
    FormInputFieldComponent,
  ],
  templateUrl: './reprocess-cvis.component.html',
  styleUrl: './reprocess-cvis.component.scss',
})
export class ReprocessCvisComponent implements OnInit {
  @ViewChild('childTable') childTable!: TableComponent; // Reference to the child component

  commonUtils = inject(CommonUtils);
  private readonly _fb = inject(FormBuilder);

  readonly SRC = IMAGE_SRC;
  readonly NO_RESULTS = NO_RESULTS;
  readonly CONST = { ...CONST };
  readonly ColumnText = ColumnText;

  readonly ColumnIds = ColumnIds;
  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMN_CONFIG = COLUMN_CONFIG;
  readonly tableData = MOCK_TABLE_CONST;
  readonly uldTypes = structuredClone(SORT_OPTIONS);
  readonly sortOption = structuredClone(SORT_OPTIONS);
  readonly SpecialCharacters = SpecialCharacters;

  // Create column search objects
  createAdminTableColumn(columnId: string) {
    return {
      itemId: columnId,
      ids: [],
      formControl: new FormControl(''),
    };
  }

  // Create admin table columns
  uldNumberData = this.createAdminTableColumn(ColumnIds.ULD_NUMBER);
  uldTypeData = this.createAdminTableColumn(ColumnIds.ULD_TYPE);
  sealNumberData = this.createAdminTableColumn(ColumnIds.SEAL_NUMBER);
  loadKeyData = this.createAdminTableColumn(ColumnIds.LOAD_KEY);
  loadChartData = this.createAdminTableColumn(ColumnIds.LOAD_CHART);
  movementData = this.createAdminTableColumn(ColumnIds.MOVEMENT);
  uldLooseCountData = this.createAdminTableColumn(ColumnIds.ULD_LOOSE_COUNT);
  loadCreateData = this.createAdminTableColumn(ColumnIds.LOAD_CREATE_DATE);
  originSortData = this.createAdminTableColumn(ColumnIds.ORIGIN_SORT);

  resetSelectDropdowns = new BehaviorSubject<boolean>(false);

  dropdownOpen = [false, false, false];
  selectedUldNumber = '';
  reprocessCVIS!: FormGroup;

  ngOnInit(): void {
    this.initForm();
  }

  /**
   * define form with form controls
   *
   * @memberof ReprocessCvisComponent
   */
  initForm() {
    this.reprocessCVIS = this._fb.group({
      percentFull: [
        '',
        Validators.compose([
          Validators.required,
          Validators.min(1),
          Validators.max(100),
        ]),
      ],
    });
  }

  search() {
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
      this.childTable?.dataSource,
      [this.uldTypeData, this.originSortData],
    );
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

  /**
   * Returns Sort for given accronyms
   *
   * @param {Arrive} arrive
   * @return {*}  {string}
   * @memberof ArriveComponent
   */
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

  submit() {
    const tableData =
      (this.childTable?.dataSource?.data as ReProcessCVIS[]) || [];
    const index = tableData.findIndex(
      (item: ReProcessCVIS) => item.uldNumber === this.selectedUldNumber,
    );
    tableData.splice(index, 1);
    if (this.childTable?.dataSource) {
      this.childTable.dataSource.data = [...tableData];
    }
    this.reprocessCVIS.reset();
  }
}
