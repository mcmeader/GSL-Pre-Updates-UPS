import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormArray, FormGroup } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { take } from 'rxjs';
import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/warning-modal/warning-modal.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { SpecialCharacters } from 'src/app/core/enums';
import {
  ServiceLevelResponse,
  ServiceLevelType,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { COMMON_CONSTS } from '../../../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../../../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION } from '../../exceptions-form.constants';
import { SummaryItem } from '../exception-summary/exception-summary.constants';
import {
  AdditionalInfoColumnIds,
  CONFIRM_MODAL,
  CONSTS,
} from './additional-info-form.constants';

@Component({
  selector: 'app-additional-info-form',
  templateUrl: './additional-info-form.component.html',
  styleUrls: ['./additional-info-form.component.scss'],
  standalone: false,
})
export class AdditionalInfoFormComponent implements OnInit {
  @Input() infoForm!: FormGroup | null;
  @Input() isNextButton = false;
  @Output() buttonClick = new EventEmitter();

  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS };
  readonly IMAGES = IMAGE_SRC;
  readonly ButtonAction = BUTTON_ACTION;
  readonly SpecialCharacters = SpecialCharacters;
  readonly COLUMN_IDS = AdditionalInfoColumnIds;

  dataSource = new MatTableDataSource<SummaryItem>();
  displayedColumns = Object.values(AdditionalInfoColumnIds);
  serviceLevelOption!: IOption[];

  constructor(
    private exceptionsUtil: CommonExceptionsUtils,
    private exceptionsService: ExceptionsScreenService,
    public commonUtils: CommonUtils,
  ) {}

  ngOnInit(): void {
    this.dataSource.data = this.formVal;
    this.exceptionsService
      .getServiceLevels()
      .pipe(take(1))
      .subscribe((value: ServiceLevelResponse) => {
        this.serviceLevelOption = value.response.serviceTypes
          .map((value: ServiceLevelType) => {
            return {
              label: value.serviceType,
              value: { label: value.serviceType, value: value.code },
            };
          })
          .sort((a, b) => a.label.localeCompare(b.label));
      });
  }

  clickButton(action: BUTTON_ACTION) {
    //Check if any values have same tracking number as RTS tracking num and
    //open confirmation popup if any match
    const sameNum = this.formData.getRawValue().some((val) => {
      return val.rtsTrackingNumber === val.trackingNo;
    });
    if (action === BUTTON_ACTION.NEXT && sameNum) {
      this.commonUtils
        .openWarningModal({
          header: CONFIRM_MODAL.header,
          body: CONFIRM_MODAL.body,
          confirmButtonText: CONFIRM_MODAL.confirmButtonText,
          rejectButtonText: CONFIRM_MODAL.rejectButtonText,
        })
        .afterClosed()
        .pipe(take(1))
        .subscribe((resp) => {
          if (resp.button === BUTTON_CLICK.ACCEPT) {
            this.buttonClick.emit(action);
          }
        });
    } else {
      this.buttonClick.emit(action);
    }
  }

  parseShipperNumber(i: number) {
    const parsedShipperNum = this.exceptionsUtil.getShipperId(
      this.formData.value[i].rtsTrackingNumber,
    );
    if (parsedShipperNum) {
      this.formData?.controls[i]
        .get('rtsShipperId')
        ?.setValue(parsedShipperNum);
      this.formData?.controls[i].get('unknownShipperNumber')?.setValue(false);
      this.formData?.controls[i].get('isNewPtnNumber')?.setValue(false);
      this.formData?.controls[i].get('selectedRTSServiceLevel')?.reset();
      this.formData?.controls[i].get('selectedRTSServiceLevel')?.disable();
    } else {
      this.formData?.controls[i].get('unknownShipperNumber')?.setValue(true);
      this.formData?.controls[i].get('isNewPtnNumber')?.setValue(true);
      this.formData?.controls[i].get('rtsShipperId')?.enable();
      this.formData?.controls[i].get('selectedRTSServiceLevel')?.enable();
    }
    this.dataSource.data = this.infoForm?.get('value')?.value;
  }

  get formData(): FormArray {
    return this.infoForm?.get('value') as FormArray;
  }

  get formVal(): SummaryItem[] {
    return this.formData?.value as SummaryItem[];
  }

  get originalServiceLevelRequired() {
    return this.formVal?.some((val) => val.isPtnNumber);
  }

  get newServiceLevelRequired() {
    return this.formVal?.some((val) => val.isNewPtnNumber);
  }

  get rtsTrackingRequired() {
    return this.formVal?.some((val) => val.isRtsNumber);
  }

  get rtsShipperRequired() {
    return this.formVal?.some((val) => val.unknownShipperNumber);
  }
}
