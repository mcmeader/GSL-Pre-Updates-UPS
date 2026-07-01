import {
  Component,
  inject,
  input,
  OnChanges,
  output,
  SimpleChanges,
  ViewChild,
} from '@angular/core';
import {
  AbstractControl,
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import {
  MatTable,
  MatTableDataSource,
  MatTableModule,
} from '@angular/material/table';
import { IonCard, IonCol, IonRow } from '@ionic/angular/standalone';
import { AddTestPackageModalComponent } from 'src/app/components/pdws/test-tracking-maintenance/add-test-package-modal/add-test-package-modal.component';
import { SpecialCharacters } from 'src/app/core/enums';
import { TestTracking } from 'src/app/core/models/pdws/test-tracking-information.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { FormInputFieldComponent } from '../../form/components/form-input-field/form-input-field.component';
import { NoResultsFoundComponent } from '../../form/components/no-results-found/no-results-found.component';
import { BUTTON_CLICK } from '../../modal/exit-modal/exit-modal.constants';
import { IMAGE_SRC, NO_RESULTS } from '../../shared-constants';
import { EditableActionCellComponent } from '../components/editable-action-cell/editable-action-cell.component';
import { NewItemIconComponent } from '../components/table-header/new-item-icon/new-item-icon.component';
import { TablePaginationComponent } from '../components/table-pagination/table-pagination.component';
import {
  ColumnIds,
  ColumnText,
  CONST,
} from './test-tracking-maintenance-table.constants';

@Component({
  selector: 'app-test-tracking-maintenance-table',
  imports: [
    IonRow,
    NoResultsFoundComponent,
    MatTableModule,
    IonCol,
    IonCard,
    NewItemIconComponent,
    FormInputFieldComponent,
    FormsModule,
    ReactiveFormsModule,
    EditableActionCellComponent,
    TablePaginationComponent,
  ],
  templateUrl: './test-tracking-maintenance-table.component.html',
  styleUrl: './test-tracking-maintenance-table.component.scss',
})
export class TestTrackingMaintenanceTableComponent implements OnChanges {
  readonly testTrackingTableData = input.required<TestTracking[]>();
  readonly deletedRecordIndex = input.required<number | null>();

  readonly editedRecord = output<TestTracking>();
  readonly deleteRecord = output<TestTracking>();

  private readonly _dialog = inject(MatDialog);
  readonly commonUtils = inject(CommonUtils);
  readonly _fb = inject(FormBuilder);

  readonly SRC = IMAGE_SRC;
  readonly ColumnIds = ColumnIds;

  readonly displayedColumns = Object.values(ColumnIds);
  readonly COLUMNTEXT = ColumnText;
  readonly NO_RESULTS = NO_RESULTS;
  readonly CONST = { ...CONST };
  readonly SpecialCharacters = SpecialCharacters;
  @ViewChild(MatTable) table!: MatTable<unknown>;

  editableRecordIndex: number | null = null;
  tableForm = new FormGroup({
    tableDataSource: new FormArray([]),
  });

  dataSource: MatTableDataSource<any> = new MatTableDataSource();

  /**
   * OnChanges Life cycle hook
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  ngOnChanges(changes: SimpleChanges): void {
    if (changes?.testTrackingTableData?.currentValue.length) {
      this.setFormData();
    }
    if (typeof changes?.deletedRecordIndex?.currentValue === 'number') {
      this.tableDataSource.removeAt(this.deletedRecordIndex() as number);
      this.table?.renderRows();
    }
  }

  /**
   * Set form data
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  setFormData() {
    this.tableDataSource.clear();
    this.testTrackingTableData().map((x) => {
      const getFormGroup = this.getFormGroup(x);
      this.tableDataSource.push(getFormGroup);
    });
    this.dataSource.data = this.tableDataSource.controls;

    this.table?.renderRows();
  }

  /**
   * Track by control for table
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  trackByControl(index: number, control: AbstractControl): string {
    const formControls = (control as FormGroup).controls;
    return `${index} ${formControls?.pristine} ${formControls?.pristine}`;
  }

  /**
   * get table data source
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  get tableDataSource(): FormArray {
    return this.tableForm.get('tableDataSource') as FormArray;
  }

  /**
   * get form control
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  getFormControl(element: AbstractControl, column: string) {
    return (element as FormGroup).get(column) as FormControl;
  }

  /**
   * Add test package
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  addTestPackage() {
    this._dialog
      .open(AddTestPackageModalComponent, {
        width: '19.63rem',
        disableClose: true,
        autoFocus: false,
      })
      .afterClosed()
      .subscribe((data) => {
        this.tableForm.get('tableDataSource')?.setValue(data);
      });
  }

  /**
   * edit test package
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  onEdit(index: number) {
    this.editableRecordIndex = index;
  }

  /**
   * edit test package
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  saveChanges() {
    this.commonUtils
      .openWarningModal({
        header: CONST.SAVE_MODAL.HEADER,
        body: CONST.SAVE_MODAL.BODY,
        confirmButtonText: CONST.SAVE_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CONST.SAVE_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          const editedRecord = this.tableDataSource.at(
            this.editableRecordIndex as number,
          );
          this.editedRecord.emit(editedRecord?.value);
          this.editableRecordIndex = null;
        }
      });
  }

  /**
   * Remove test package
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  removeTestPackage(trackingMaintenance: FormGroup, index: number) {
    this.editableRecordIndex = null;
    this.commonUtils
      .openWarningModal({
        header: CONST.REMOVE,
        body: CONST.REMOVE_MESSAGE,
        confirmButtonText: CONST.YES,
        rejectButtonText: CONST.NO,
        extraText: trackingMaintenance?.value?.testTrackingNo,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          const deleteRecord = this.tableDataSource.at(index);
          this.deleteRecord.emit({ ...deleteRecord?.value, index });
        }
      });
  }

  /**
   * get form group
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  getFormGroup(data: TestTracking) {
    return new FormGroup({
      locationId: new FormControl(data.locationId),
      testTrackingNo: new FormControl(data.testTrackingNo),
      testLength: new FormControl(
        data.testLength,
        Validators.compose([Validators.required]),
      ),
      testWidth: new FormControl(
        data.testWidth,
        Validators.compose([Validators.required]),
      ),
      testHeight: new FormControl(
        data.testHeight,
        Validators.compose([Validators.required]),
      ),
      testWeight: new FormControl(
        data.testWeight,
        Validators.compose([Validators.required]),
      ),
    });
  }

  /**
   * cancel edit and show confirmation modal
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  cancelEdit(index: number) {
    this.commonUtils
      .openWarningModal({
        header: CONST.CANCEL_MODAL.HEADER,
        body: CONST.CANCEL_MODAL.BODY,
        confirmButtonText: CONST.CANCEL_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CONST.CANCEL_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.editableRecordIndex = null;

          this.tableDataSource
            .at(index)
            .setValue(this.testTrackingTableData().at(index));
        }
      });
  }

  preventMaxLimitValue(event: KeyboardEvent) {
    const value: string = (event?.target as HTMLInputElement)?.value;
    const isDecimal = value.includes('.');

    if (isDecimal) {
      const decimalPart = value.split('.')[1];
      if (decimalPart && decimalPart.length >= 2) {
        event.preventDefault();
        return false;
      }
    }

    if (value.includes('.') && event.key === '.') {
      event.preventDefault();
      return false;
    }

    return true;
  }
}
