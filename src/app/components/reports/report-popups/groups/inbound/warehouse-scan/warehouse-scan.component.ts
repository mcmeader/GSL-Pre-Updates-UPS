import { formatDate } from '@angular/common';
import { Component, inject, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { sortCodeAllOption } from 'src/app/components/reports/reports.constants';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { WarehouseScanReportRequest } from 'src/app/core/models/reports/reports.model';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { InboundReportsService } from 'src/app/core/services/reports/inbound/inbound-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { REPORT_NAME, WAREHOUSE_SCAN } from './warehouse-scan.constants';

@Component({
  selector: 'app-warehouse-scan',
  templateUrl: './warehouse-scan.component.html',
  styleUrls: ['./warehouse-scan.component.scss'],
  standalone: false,
})
export class WarehouseScanComponent implements OnInit {
  private readonly _sortCodeService = inject(SortCodeService);

  readonly CONSTS = WAREHOUSE_SCAN;
  readonly IMAGES = IMAGE_SRC;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();
  readonly BUTTON_TYPES = BUTTON_TYPES;

  warehouseScanForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;
  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<WarehouseScanComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private inboundReportsService: InboundReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.warehouseScanForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof WarehouseScanComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * init form with formControl
   *
   * @memberof WarehouseScanComponent
   */
  initForm() {
    this.warehouseScanForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
    });
  }
  /**
   * set date validation
   *
   * @memberof WarehouseScanComponent
   */
  setDateValidation() {
    const currDate = new Date();
    this.minDate = new Date(
      currDate.getFullYear(),
      currDate.getMonth(),
      currDate.getDate() - 4,
    );
    this.maxDate = new Date(
      currDate.getFullYear(),
      currDate.getMonth(),
      currDate.getDate() + 3,
    );
  }
  /**
   * Used to open close window popup
   *
   * @memberof WarehouseScanComponent
   */
  onExit() {
    this.dialogRef.close();
    this.commonUtils
      .openWarningModal({
        header: CLOSE_MODAL.HEADER,
        body: CLOSE_MODAL.BODY,
        confirmButtonText: CLOSE_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CLOSE_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.REJECT) {
          this.reOpenPopup();
        }
      });
  }
  /**
   * Used to reopen popup when reject button clicked
   *
   * @memberof WarehouseScanComponent
   */
  reOpenPopup() {
    this.dialog.open(WarehouseScanComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.warehouseScanForm,
    });
  }

  /**
   * Used to get warehouse scan report
   *
   * @memberof WarehouseScanComponent
   */
  getReport() {
    const warehouseRequest: WarehouseScanReportRequest = {
      sortDate: formatDate(
        this.warehouseScanForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.warehouseScanForm.value.sortCode,
    };

    this.inboundReportsService
      .getWareHouseScanReport(warehouseRequest)
      .pipe(
        take(1),
        map((data) => {
          const warehouseScan = data?.response?.warehouseScan || [];
          if (warehouseScan.length) {
            return this.reportUtils.exportCSVReport(
              warehouseScan,
              REPORT_NAME,
              null,
              null,
              false,
            );
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }
}
