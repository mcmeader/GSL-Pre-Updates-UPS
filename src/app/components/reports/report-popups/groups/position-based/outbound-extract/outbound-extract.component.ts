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
import { OutboundExtractRequest } from 'src/app/core/models/reports/reports.model';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { PositionBasedReportsService } from 'src/app/core/services/reports/position-based/position-based-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import {
  EXTRACT_TYPES,
  OUTBOUND_EXTRACT,
  REPORT_NAME,
} from './outbound-extract.constants';

@Component({
  selector: 'app-outbound-extract',
  templateUrl: './outbound-extract.component.html',
  styleUrls: ['./outbound-extract.component.scss'],
  standalone: false,
})
export class OutboundExtractComponent implements OnInit {
  private readonly _sortCodeService = inject(SortCodeService);

  readonly CONSTS = OUTBOUND_EXTRACT;
  readonly IMAGES = IMAGE_SRC;
  readonly SORT_CODES = this._sortCodeService.sortCodeOption();
  readonly EXTRACT_TYPES = EXTRACT_TYPES;
  readonly BUTTON_TYPES = BUTTON_TYPES;

  outBoundExtractForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;

  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<OutboundExtractComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private positionBasedReportsService: PositionBasedReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.outBoundExtractForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof OutboundExtractComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof OutboundExtractComponent
   */
  initForm() {
    this.outBoundExtractForm = this.fb.group({
      sortDate: [new Date()],
      sortCode: [sortCodeAllOption.value],
      extractType: [EXTRACT_TYPES[0].value],
    });
  }
  /**
   * set date validation
   *
   * @memberof OutboundExtractComponent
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
   * @memberof OutboundExtractComponent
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
   * @memberof OutboundExtractComponent
   */
  reOpenPopup() {
    this.dialog.open(OutboundExtractComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.outBoundExtractForm,
    });
  }
  getReport() {
    const request: OutboundExtractRequest = {
      sortDate: formatDate(
        this.outBoundExtractForm.value.sortDate,
        'yyyy-MM-dd',
        'en-US',
      ),
      sortCode: this.outBoundExtractForm.value.sortCode,
      extractType: this.outBoundExtractForm.value.extractType,
    };

    this.positionBasedReportsService
      .getOutboundExtractReport(request)
      .pipe(
        take(1),
        map((data) => {
          const outboundExtract = data?.response?.outboundExtract || [];
          if (outboundExtract.length) {
            return this.reportUtils.exportCSVReport(
              outboundExtract,
              REPORT_NAME,
              null,
              null,
              false,
              null,
              true,
            );
          }
          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
        finalize(() => this.dialogRef.close()),
      )
      .subscribe();
  }
}
