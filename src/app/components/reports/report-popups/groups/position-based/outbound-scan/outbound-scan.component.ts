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
import { OutboundScanRequest } from 'src/app/core/models/reports/reports.model';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { PositionBasedReportsService } from 'src/app/core/services/reports/position-based/position-based-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import {
  OUTBOUND_SCAN,
  REPORT_NAME,
  REPORT_TYPES,
} from './outbound-scan.constants';

@Component({
  selector: 'app-outbound-scan',
  templateUrl: './outbound-scan.component.html',
  styleUrls: ['./outbound-scan.component.scss'],
  standalone: false,
})
export class OutboundScanComponent implements OnInit {
  private readonly _sortCodeService = inject(SortCodeService);

  readonly CONSTS = OUTBOUND_SCAN;
  readonly IMAGES = IMAGE_SRC;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();
  readonly REPORT_TYPES = REPORT_TYPES;
  readonly BUTTON_TYPES = BUTTON_TYPES;

  outboundScanForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;

  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<OutboundScanComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private positionBasedReportsService: PositionBasedReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.outboundScanForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof OutboundScanComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * init form with formControl
   *
   * @memberof OutboundScanComponent
   */
  initForm() {
    this.outboundScanForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
      reportType: [REPORT_TYPES[0].value],
    });
  }
  /**
   * set date validation
   *
   * @memberof OutboundScanComponent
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
   * @memberof OutboundScanComponent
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
   * @memberof OutboundScanComponent
   */
  reOpenPopup() {
    this.dialog.open(OutboundScanComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.outboundScanForm,
    });
  }
  /**
   * Used to get outbound scan report
   *
   * @memberof OutboundScanComponent
   */
  getReport() {
    const request: OutboundScanRequest = {
      localDate: formatDate(
        this.outboundScanForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.outboundScanForm.value.sortCode,
      pkgscans: this.outboundScanForm.value.reportType,
    };

    this.positionBasedReportsService
      .getOutboundScanReport(request)
      .pipe(
        take(1),
        map((data) => {
          const outboundScan = data?.response?.outboundScan || [];
          if (outboundScan.length) {
            return this.reportUtils.exportCSVReport(outboundScan, REPORT_NAME);
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }
}
