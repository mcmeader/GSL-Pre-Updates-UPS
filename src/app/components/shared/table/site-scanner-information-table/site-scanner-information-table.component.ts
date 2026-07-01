import {
  Component,
  DestroyRef,
  inject,
  OnInit,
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
import { MatTable, MatTableModule } from '@angular/material/table';
import { IonRow } from '@ionic/angular/standalone';
import { SpecialCharacters } from 'src/app/core/enums';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { DataUtils } from 'src/app/core/utils/data/data.utils';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormInputFieldComponent } from '../../form/components/form-input-field/form-input-field.component';
import { NoResultsFoundComponent } from '../../form/components/no-results-found/no-results-found.component';
import { BUTTON_CLICK } from '../../modal/exit-modal/exit-modal.constants';
import { IMAGE_SRC, NO_RESULTS } from '../../shared-constants';
import { EditableActionCellComponent } from '../components/editable-action-cell/editable-action-cell.component';
import {
  ColumnIds,
  ColumnText,
  CONST,
  SITE_SCANNER_MOCK_DATA,
  SiteScannerInformation,
} from './site-scanner-information-table.constants';

@Component({
  selector: 'app-site-scanner-information-table',
  imports: [
    IonRow,
    NoResultsFoundComponent,
    MatTableModule,
    FormInputFieldComponent,
    FormsModule,
    ReactiveFormsModule,
    EditableActionCellComponent,
  ],
  templateUrl: './site-scanner-information-table.component.html',
  styleUrl: './site-scanner-information-table.component.scss',
})
export class SiteScannerInformationTableComponent implements OnInit {
  readonly commonUtils = inject(CommonUtils);
  readonly _fb = inject(FormBuilder);
  readonly _dataUtils = inject(DataUtils);
  readonly destroy = inject(DestroyRef);

  readonly SRC = IMAGE_SRC;
  readonly NO_RESULTS = NO_RESULTS;
  readonly CONST = { ...CONST };
  readonly COLUMNTEXT = ColumnText;
  readonly SpecialCharacters = SpecialCharacters;
  @ViewChild(MatTable) table!: MatTable<unknown>;

  // Site scanner table
  readonly displayedColumns = Object.values(ColumnIds);
  readonly TABLE_DATA = SITE_SCANNER_MOCK_DATA;
  siteEditableRecordIndex: number | null = null;
  siteTableForm!: FormGroup;

  /**
   * Initialize Component
   *
   * @memberof SiteScannerInformationTableComponent
   */
  ngOnInit(): void {
    this.siteTableForm = this._fb.group({
      tableDataSource: this._fb.array(
        SITE_SCANNER_MOCK_DATA.map((x) => this.getSiteFormGroup(x)),
      ),
    });
    this.subscribes();
  }

  /**
   * used to subscribes async data from service
   *
   * @memberof TestTrackingMaintenanceTableComponent
   */
  subscribes() {
    this._dataUtils.scannerMaintenance$
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((resp) => {
        if (resp && resp?.scannerMaintenance) {
          this.addDataToTable(resp?.scannerMaintenance);
        }
      });
  }

  /**
   * Add data to table
   *
   * @memberof SiteScannerInformationTableComponent
   */
  addDataToTable(formValue: SiteScannerInformation) {
    this.tableDataSource.push(this.getSiteFormGroup(formValue));
    this.table.renderRows();
  }

  /**
   * get table data source
   *
   * @memberof SiteScannerInformationTableComponent
   */
  get tableDataSource(): FormArray {
    return this.siteTableForm.get('tableDataSource') as FormArray;
  }
  /**
   * Track by control for table
   *
   * @memberof SiteScannerInformationTableComponent
   */
  trackByControl(index: number, control: AbstractControl): string {
    const formControls = (control as FormGroup).controls;
    return `${index} ${formControls?.pristine} ${formControls?.pristine}`;
  }

  /**
   * get form control
   *
   * @memberof SiteScannerInformationTableComponent
   */
  getFormControl(element: AbstractControl, column: string) {
    return (element as FormGroup).get(column) as FormControl;
  }

  /**
   * get form group
   *
   * @memberof SiteScannerInformationTableComponent
   */
  getSiteFormGroup(data: SiteScannerInformation) {
    return new FormGroup({
      scannerId: new FormControl(
        data.scannerId,
        Validators.compose([Validators.required]),
      ),
      sorterId: new FormControl(
        data.sorterId,
        Validators.compose([Validators.required]),
      ),

      scannerDescription: new FormControl(
        data.scannerDescription,
        Validators.compose([Validators.required]),
      ),
    });
  }

  /**
   * edit site
   * @memberof SiteScannerInformationTableComponent
   */
  onSiteEdit(_siteScannerInformation: SiteScannerInformation, index: number) {
    this.siteEditableRecordIndex = index;
  }

  /**
   * cancel site edit and show confirmation modal
   *
   * @memberof SiteScannerInformationTableComponent
   */
  cancelSiteEdit(index: number) {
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
          this.siteEditableRecordIndex = null;
          this.tableDataSource
            .at(index)
            .setValue(SITE_SCANNER_MOCK_DATA.at(index));
        }
      });
  }

  /**
   * edit test package
   *
   * @memberof SiteScannerInformationTableComponent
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
          this.siteEditableRecordIndex = null;
        }
      });
  }

  /**
   * Remove site
   *
   * @memberof SiteScannerInformationTableComponent
   */
  removeSite(siteScannerInformation: FormGroup, index: number) {
    this.siteEditableRecordIndex = null;
    this.commonUtils
      .openWarningModal({
        header: CONST.REMOVE,
        body: CONST.REMOVE_MESSAGE,
        confirmButtonText: CONST.YES,
        rejectButtonText: CONST.NO,
        extraText: siteScannerInformation.value.scannerId,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.tableDataSource.removeAt(index);
          this.table.renderRows();
        }
      });
  }
}
