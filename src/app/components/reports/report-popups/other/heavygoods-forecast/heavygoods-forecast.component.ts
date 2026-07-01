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
import type { HeavyGoodsForecastRequest } from '@models/reports/reports.model';
import { OtherReportsService } from '@services/reports/other/other-reports.service';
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
import { CLOSE_MODAL } from '../../report-popups.constants';
import {
  HEAVYGOODS_FORECAST,
  INBOUND_FORECAST,
} from './heavygoods-forecast.constants';

@Component({
  selector: 'app-heavygoods-forecast',
  templateUrl: './heavygoods-forecast.component.html',
  styleUrls: ['./heavygoods-forecast.component.scss'],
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
export class HeavygoodsForecastComponent implements OnInit {
  readonly input = inject<FormGroup | null>(MAT_DIALOG_DATA);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly commonUtils = inject(CommonUtils);
  private readonly dialog = inject(MatDialog);
  private readonly dialogRef =
    inject<MatDialogRef<HeavygoodsForecastComponent>>(MatDialogRef);
  private readonly fb = inject(FormBuilder);
  private readonly otherReportsService = inject(OtherReportsService);
  private readonly reportUtils = inject(ReportsUtils);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = HEAVYGOODS_FORECAST;
  readonly INBOUND_FORECAST = INBOUND_FORECAST;

  forecastForm!: FormGroup;
  maxDate!: Date;
  minDate!: Date;

  constructor() {
    if (this.input !== null) {
      this.forecastForm = this.input;
    }
  }

  ngOnInit(): void {
    this.initForm();
    this.setDateValidation();
  }

  getReport(): void {
    const request: HeavyGoodsForecastRequest = {
      fromDate: formatDate(this.forecastForm.value.from, 'yyyy-MM-dd', 'en-US'),
      toDate: formatDate(this.forecastForm.value.to, 'yyyy-MM-dd', 'en-US'),
      inboundForecast: this.forecastForm.value.inboundForecast,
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

  initForm(): void {
    this.forecastForm = this.fb.group({
      inboundForecast: [INBOUND_FORECAST[0]?.value],
      from: [new Date()],
      to: [new Date()],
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
    this.dialog.open(HeavygoodsForecastComponent, {
      width: '25rem',
      disableClose: true,
      autoFocus: false,
      data: this.forecastForm,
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
