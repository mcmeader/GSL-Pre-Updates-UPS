import { formatDate } from '@angular/common';
import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { finalize, map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { HeavyGoodsForecastRequest } from 'src/app/core/models/reports/reports.model';
import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import {
  HEAVYGOODS_FORECAST,
  INBOUND_FORECAST,
} from './heavygoods-forecast.constants';

@Component({
  selector: 'app-heavygoods-forecast',
  templateUrl: './heavygoods-forecast.component.html',
  styleUrls: ['./heavygoods-forecast.component.scss'],
  standalone: false,
})
export class HeavygoodsForecastComponent implements OnInit {
  readonly CONSTS = HEAVYGOODS_FORECAST;
  readonly IMAGES = IMAGE_SRC;
  readonly INBOUND_FORECAST = INBOUND_FORECAST;
  readonly BUTTON_TYPES = BUTTON_TYPES;

  foreCastForm!: FormGroup;
  minDate!: Date;
  maxDate!: Date;

  constructor(
    @Inject(MAT_DIALOG_DATA) public input: FormGroup | null,
    private readonly dialogRef: MatDialogRef<HeavygoodsForecastComponent>,
    private dialog: MatDialog,
    private fb: FormBuilder,
    private otherReportsService: OtherReportsService,
    private reportUtils: ReportsUtils,
    private commonUtils: CommonUtils,
  ) {
    if (this.input !== null) {
      this.foreCastForm = this.input;
    }
  }
  /**
   * ngOnInit LifeCycle hooks
   *
   * @memberof HeavygoodsForecastComponent
   */
  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }
  /**
   * init form with formControl
   *
   * @memberof HeavygoodsForecastComponent
   */
  initForm() {
    this.foreCastForm = this.fb.group({
      inboundForecast: [INBOUND_FORECAST[0].value],
      from: [new Date()],
      to: [new Date()],
    });
  }
  /**
   * set date validation
   *
   * @memberof HeavygoodsForecastComponent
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
   * @memberof HeavygoodsForecastComponent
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
   * @memberof HeavygoodsForecastComponent
   */
  reOpenPopup() {
    this.dialog.open(HeavygoodsForecastComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.foreCastForm,
    });
  }

  getReport() {
    const request: HeavyGoodsForecastRequest = {
      fromDate: formatDate(this.foreCastForm.value.from, 'yyyy-MM-dd', 'en-US'),
      toDate: formatDate(this.foreCastForm.value.to, 'yyyy-MM-dd', 'en-US'),
      inboundForecast: this.foreCastForm.value.inboundForecast,
    };

    this.otherReportsService
      .getHeavyGoodsForecastReport(request)
      .pipe(
        take(1),
        map((data) => {
          const heavygoodsForecast = data?.response?.heavygoodsForecast || [];
          if (heavygoodsForecast.length) {
            return this.reportUtils.exportCSVReport(
              heavygoodsForecast,
              HEAVYGOODS_FORECAST.HEADER,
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
