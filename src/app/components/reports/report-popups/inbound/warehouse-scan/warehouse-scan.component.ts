import { formatDate } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { WarehouseScanReportRequest } from '@models/reports/reports.model';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { InboundReportsService } from '@services/reports/inbound/inbound-reports.service';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { sortCodeAllOption } from '../../../reports.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { REPORT_NAME, WAREHOUSE_SCAN } from './warehouse-scan.constants';

@Component({
  selector: 'app-warehouse-scan',
  templateUrl: './warehouse-scan.component.html',
  styleUrls: ['./warehouse-scan.component.scss'],
  imports: [
    FormDatePickerComponent,
    FormSelectComponent,
    FormsModule,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class WarehouseScanComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonUtils = inject(CommonUtils);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<WarehouseScanComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly inboundReportsService = inject(InboundReportsService);
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = WAREHOUSE_SCAN;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();

  maxDate!: Date;
  minDate!: Date;
  warehouseScanForm!: FormGroup;

  constructor() {
    if (this.input !== null) {
      this.warehouseScanForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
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

  initForm(): void {
    this.warehouseScanForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
    });
  }

  onExit(): void {
    this.dialogRef.close();
    this.commonPopupUtils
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

  reOpenPopup(): void {
    this.dialog.open(WarehouseScanComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.warehouseScanForm,
    });
  }

  setDateValidation(): void {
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
}
