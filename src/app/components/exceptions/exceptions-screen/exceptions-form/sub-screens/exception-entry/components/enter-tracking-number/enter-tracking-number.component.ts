import { COMMA, ENTER, SPACE } from '@angular/cdk/keycodes';
import {
  Component,
  DestroyRef,
  inject,
  Input,
  OnInit,
  output,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, AbstractControl } from '@angular/forms';
import { MatChipInputEvent } from '@angular/material/chips';
import { MatDialog } from '@angular/material/dialog';
import { map, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { SpecialCharacters } from 'src/app/core/enums';
import { UserAdmin } from 'src/app/core/models/admin';
import { InterceptError } from 'src/app/core/models/common/api.common.model';
import {
  AddToBatchRequestBody,
  AddToBatchResponse,
  AddToBatchResponseBody,
  FormTrackingNumber,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { ExceptionsScreenService } from 'src/app/core/services/exceptions/exceptions-screen/exceptions-screen.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  COMMON_CONSTS,
  DropdownOptions,
} from '../../../../../shared/common-constants.constants';
import { CommonExceptionsUtils } from '../../../../../shared/common-utils/common-exceptions.utils';
import { CONSTS } from '../../../../exceptions-form.constants';
import { EnterServiceLevelComponent } from '../enter-selected-service-level/enter-service-level.component';
import { EnterShipperComponent } from '../enter-shipper/enter-shipper.component';
import { TOOLTIP_TEXT } from './enter-tracking-number.constants';

type InputErrorKey =
  | 'invalidAccount'
  | 'duplicateAccount'
  | 'missingShipperId'
  | 'invalidTrackingNumber'
  | 'fullBatch'
  | 'interceptError'
  | 'invalidShipperNumber';

interface TrackingErrors {
  existsError?: boolean;
  invalidError?: boolean;
  missingShipperId?: boolean;
  fullBatch?: boolean;
  intercept?: boolean;
  invalidShipperNumber?: boolean;
  invalidAccount?: boolean;
}

@Component({
  selector: 'app-enter-tracking-number',
  templateUrl: './enter-tracking-number.component.html',
  styleUrls: ['./enter-tracking-number.component.scss'],
  standalone: false,
})
export class EnterTrackingNumberComponent implements OnInit {
  @Input() form!: FormGroup;
  @Input() currentUser?: UserAdmin;

  addToBatchOutput = output<AddToBatchResponseBody>();
  removeTrackingNumber = output();

  destroy = inject(DestroyRef);

  readonly CONSTANTS = { ...CONSTS, ...COMMON_CONSTS, ...TOOLTIP_TEXT };
  readonly IMAGES = IMAGE_SRC;
  readonly separatorKeysCodes = [ENTER, COMMA, SPACE] as const;
  readonly SpecialCharacters = SpecialCharacters;

  private missingShipperIdCount = 0;

  eventTypeOptions: DropdownOptions[] = [];
  reasonOptions: DropdownOptions[] = [];
  statusOptions: DropdownOptions[] = [];
  resolutionOptions: DropdownOptions[] = [];
  disableInput = false;

  constructor(
    public readonly commonUtils: CommonUtils,
    private dialog: MatDialog,
    private exceptionsService: ExceptionsScreenService,
    private exceptionsUtils: CommonExceptionsUtils,
  ) {}

  ngOnInit(): void {
    // Trim any whitespace for input tracking numbers
    this.form
      .get('currentTrackingNumber')
      ?.valueChanges.pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        if (val != null) {
          const ctrl = this.form.get('currentTrackingNumber');
          const trimmed = String(val).trim();
          if (trimmed !== val) {
            ctrl?.setValue(trimmed, { emitEvent: false });
            ctrl?.updateValueAndValidity({ emitEvent: false });
          }

          // Clear banner flags on user edits
          this.setTrackingNumbersErrorFlag('invalidTrackingNumber', false);
          this.setTrackingNumbersErrorFlag('duplicateAccount', false);
          this.setTrackingNumbersErrorFlag('fullBatch', false);
          this.setTrackingNumbersErrorFlag('interceptError', false);
          this.setTrackingNumbersErrorFlag('invalidAccount', false);
        }
      });
  }

  //After adding a tracking number
  addTrackingNum(event: MatChipInputEvent): void {
    const raw = (event?.value ?? '').toUpperCase();
    const value = raw.trim();

    if (!value) {
      event.chipInput?.clear();
      return;
    }

    // Only enforce max length on FE; HTML already blocks disallowed chars
    const currentCtrl = this.form.get('currentTrackingNumber');
    const tooLong = value.length > 18;

    if (tooLong) {
      currentCtrl?.setErrors({
        ...(currentCtrl?.errors ?? {}),
        invalidTrackingNumber: true,
      });
      currentCtrl?.markAsTouched();
      currentCtrl?.updateValueAndValidity({ emitEvent: false });

      this.setTrackingNumbersErrorFlag('invalidTrackingNumber', true);
      event.chipInput?.clear();
      return;
    }

    const batch = this.getFormValues(value);

    if (this.currentUser) {
      // clear any stale errors since we're accepting the input
      currentCtrl?.setErrors(null);
      currentCtrl?.updateValueAndValidity({ emitEvent: false });
      this.setTrackingNumbersErrorFlag('invalidTrackingNumber', false);

      this.addToBatch(value, this.currentUser.location, batch);
    }

    event.chipInput?.clear();
  }

  //After deleting an existing tracking number
  removeTrackingNum(index: number): void {
    const currNo = this.form.get('currentTrackingNumber');
    currNo?.reset();
    currNo?.updateValueAndValidity();

    const removedItem: FormTrackingNumber | undefined =
      this.trackingNumbers?.value?.[index];
    if (removedItem?.errors?.missingShipperId) {
      this.decMissingShipperId('removeTrackingNum', removedItem.trackingNumber);
    }

    this.trackingNumbersSummary?.value?.splice(index, 1);
    this.trackingNumbers?.value?.splice(index, 1);
    this.trackingNumbersSummary.setValue([
      ...(this.trackingNumbersSummary.value ?? []),
    ]);
    this.trackingNumbers.setValue([...(this.trackingNumbers.value ?? [])]);
    this.trackingNumbers.updateValueAndValidity();

    this.disableInput = false;

    const deniedValues = this.form.get('enterpriseDeniedValues')
      ?.value as InterceptError[];
    const summaryList: string[] = this.trackingNumbersSummary?.value ?? [];
    this.form
      .get('enterpriseDeniedValues')
      ?.setValue(
        deniedValues.filter((val) => !summaryList.includes(val.trackingNumber)),
      );

    this.removeTrackingNumber.emit();
  }

  //After clicking edit to add a shipper id to to a tracking number without one
  addShipperId(trackingNumberItem: FormTrackingNumber) {
    this.dialog
      .open(EnterShipperComponent, {
        width: '32.375rem',
        data: { trackingNumberItem },
        disableClose: true,
      })
      .afterClosed()
      .subscribe((resp: FormTrackingNumber | undefined) => {
        if (!resp) {
          return;
        }
        if (this.currentUser?.location) {
          this.form?.get('currentTrackingNumber')?.reset();
          const batch = this.getFormValues(
            resp.trackingNumber ?? '',
            resp.shipperId ?? '',
          );
          this.editBatch(resp.trackingNumber, this.currentUser.location, batch);
        }
      });
  }

  addToBatch(
    tracknum: string,
    location: string,
    batch: AddToBatchRequestBody | null,
  ): void {
    if (batch) {
      const currTrackingNum: FormTrackingNumber = {
        trackingNumber: tracknum,
        shipperId: batch.shipperNumber,
        errors: {
          existsError: false,
          invalidError: false,
          missingShipperId: false,
        },
        additionalInfo: {
          rtsTrackingNumber: '',
          selectedServiceLevel: '',
          isPtnNumber: false,
          isRTSNumber: false,
          ddo: false,
        },
      };

      if (batch.shipperNumber === '') {
        // Throws '! Missing Shipper ID.' error message to the form
        currTrackingNum.errors.missingShipperId = true;
        this.incMissingShipperId('addToBatch', tracknum);
      }
      this.trackingNumbers.value.push(currTrackingNum);

      this.trackingNumbers.setValue([...this.trackingNumbers.value]); // ← new reference
      this.trackingNumbers.markAsDirty();
      this.trackingNumbers.updateValueAndValidity();

      //Only add to batch if tracking number has a shipper number
      if (!currTrackingNum.errors.missingShipperId) {
        //Mark Tracking Numbers as Touched and valid so required flag goes away
        this.trackingNumbers?.markAsDirty();
        this.trackingNumbers?.updateValueAndValidity();
        this.callAddToBatchApi(currTrackingNum, location, batch);
      }
    }
  }

  getFormValues(trackingNo: string, shipperId = ''): AddToBatchRequestBody {
    const formValues = {} as AddToBatchRequestBody;

    if (this.trackingNumbersSummary?.value) {
      formValues.recentTracknos = this.trackingNumbersSummary?.value;
    }

    this.getShipperAndTrackingNumber(
      formValues,
      trackingNo.toUpperCase(),
      shipperId,
    );

    this.form.get('currentTrackingNumber')?.updateValueAndValidity();
    return formValues;
  }

  printLabel(trackingNumberItem: FormTrackingNumber) {
    if (trackingNumberItem.trackingNumber.substring(0, 2) !== '1Z') {
      this.dialog
        .open(EnterServiceLevelComponent, {
          width: '32.375rem',
          height: '19rem',
          disableClose: true,
        })
        .afterClosed()
        .subscribe((returnVal: string) => {
          this.reprintLabel(trackingNumberItem.trackingNumber, returnVal);
        });
    } else {
      this.reprintLabel(trackingNumberItem.trackingNumber, '');
    }
  }

  get trackingNumbers(): AbstractControl {
    const ctrl = this.form?.get('trackingNumbers');
    if (!ctrl) {
      throw new Error('trackingNumbers control not found on form');
    }
    return ctrl;
  }

  get trackingNumbersSummary() {
    return this.form.get('trackingNumbersSummary') as FormControl;
  }

  private reprintLabel(trackingNo: string, selectedServiceLevelId: string) {
    this.exceptionsUtils
      .reprintLabels(trackingNo, selectedServiceLevelId)
      .pipe(take(1))
      .subscribe((val) => {
        //If no error responses then show success
        if (val.response !== '') {
          this.commonUtils.updateBannerType(BANNER_TYPE.LABEL_PRINTED);
        }
        this.commonUtils.updateLoadingModal(false);
      });
  }

  private editBatch(
    tracknum: string,
    location: string,
    batch: AddToBatchRequestBody | null,
  ): void {
    if (batch && tracknum) {
      const valueIndex = this.trackingNumbers.value.findIndex(
        (value: FormTrackingNumber) => value.trackingNumber === tracknum,
      );

      const previouslyMissing =
        valueIndex > -1
          ? !!this.trackingNumbers.value[valueIndex]?.errors?.missingShipperId
          : false;

      const currTrackingNum: FormTrackingNumber = {
        trackingNumber: tracknum,
        shipperId: batch?.shipperNumber,
        errors: {
          existsError: false,
          invalidError: false,
          missingShipperId: false,
        },
        additionalInfo: {
          rtsTrackingNumber: '',
          selectedServiceLevel: '',
          isPtnNumber: false,
          isRTSNumber: false,
        },
      };

      if (valueIndex > -1) {
        const arr = (this.trackingNumbers.value ?? []) as FormTrackingNumber[];
        const next = [...arr];
        next[valueIndex] = currTrackingNum;
        this.trackingNumbers.setValue(next);
      }

      if (previouslyMissing) {
        this.decMissingShipperId('editBatch.addedShipperId', tracknum);
      }

      this.callAddToBatchApi(currTrackingNum, location, batch);
      this.trackingNumbers?.updateValueAndValidity();
    }
  }

  private callAddToBatchApi(
    currTrackingNum: FormTrackingNumber,
    location: string,
    batch: AddToBatchRequestBody,
  ) {
    this.exceptionsService
      .addToBatch(location, { exceptions: batch })
      .pipe(
        map((result: AddToBatchResponse) => {
          if (result.error?.errors) {
            this.checkInterceptErrors(result);
            return;
          }

          if (this.form.errors) {
            return;
          }

          // populate currTrackingNum.errors & form flags
          this.exceptionsUtils.checkAddToBatchErrors(
            currTrackingNum,
            result,
            this.form,
          );

          const e = (currTrackingNum.errors ?? {}) as TrackingErrors;

          if (e.invalidError) {
            this.setTrackingNumbersErrorFlag('invalidTrackingNumber', true);
          }
          if (e.existsError) {
            this.setTrackingNumbersErrorFlag('duplicateAccount', true);
          }
          if (e.invalidAccount) {
            this.setTrackingNumbersErrorFlag('invalidAccount', true);
          }
          if (e.fullBatch) {
            this.setTrackingNumbersErrorFlag('fullBatch', true);
          }
          if (e.invalidShipperNumber) {
            // Keep prior behavior: surface as invalid tracking number
            this.setTrackingNumbersErrorFlag('invalidTrackingNumber', true);
          }

          // PTN detection
          currTrackingNum.additionalInfo.isPtnNumber = this.checkPTNNumber(
            currTrackingNum.trackingNumber,
          );

          if (result?.response) {
            // Sync summary
            this.trackingNumbersSummary?.setValue(
              result?.response?.recentTracknos,
            );

            // DDO flag
            currTrackingNum.additionalInfo.ddo = result.response.ddo;

            // Notify parent
            this.addToBatchOutput.emit(result?.response);

            // Clear banner flags on success
            this.setTrackingNumbersErrorFlag('invalidTrackingNumber', false);
            this.setTrackingNumbersErrorFlag('duplicateAccount', false);
            this.setTrackingNumbersErrorFlag('fullBatch', false);
            this.setTrackingNumbersErrorFlag('interceptError', false);
            this.setTrackingNumbersErrorFlag('invalidAccount', false);
          }
        }),
      )
      .subscribe();
  }

  private getShipperAndTrackingNumber(
    formValues: AddToBatchRequestBody,
    currTrackingNum: string,
    shipperId: string,
  ) {
    formValues.trackingNumber = currTrackingNum || '';
    if (!currTrackingNum) {
      formValues.shipperNumber = shipperId || '';
    } else {
      formValues.shipperNumber =
        this.exceptionsUtils.getShipperId(currTrackingNum) || shipperId;
    }
  }

  private checkPTNNumber(trackingNum: string) {
    const ptnRegex = new RegExp(/[0-9AC-Y]\d{10}$/);
    if (trackingNum.length === 11 && ptnRegex.test(trackingNum)) {
      return true;
    }
    return false;
  }

  private checkInterceptErrors(result: AddToBatchResponse) {
    this.commonUtils
      .openDoNotProcessModal(result.error?.errors as InterceptError[])
      .afterClosed()
      .subscribe(() => {
        const currNo = this.form.get('currentTrackingNumber');
        currNo?.reset();
        currNo?.updateValueAndValidity();

        const tnCtrl = this.form.get('trackingNumbers');
        const tnArray: FormTrackingNumber[] = tnCtrl?.value ?? [];
        const popped = tnArray?.[tnArray.length - 1];

        if ((popped?.errors as TrackingErrors)?.missingShipperId) {
          this.decMissingShipperId('intercept.pop', popped.trackingNumber);
        }

        tnArray.pop();
        tnCtrl?.setValue([...tnArray]);
        tnCtrl?.markAsDirty();
        tnCtrl?.updateValueAndValidity();
      });
  }

  private incMissingShipperId(_reason: string, _trackingNumber?: string) {
    this.missingShipperIdCount++;

    if (this.missingShipperIdCount >= 1) {
      this.trackingNumbers.setErrors({
        ...(this.trackingNumbers.errors ?? {}),
        missingShipperId: true,
      });
    }
  }

  private decMissingShipperId(_reason: string, _trackingNumber?: string) {
    if (this.missingShipperIdCount > 0) {
      this.missingShipperIdCount--;

      if (this.missingShipperIdCount === 0) {
        const { missingShipperId, ...others } =
          this.trackingNumbers.errors ?? {};
        this.trackingNumbers.setErrors(
          Object.keys(others).length ? others : null,
        );
      } else {
        this.trackingNumbers.setErrors({
          ...(this.trackingNumbers.errors ?? {}),
          missingShipperId: true,
        });
      }
    }
  }

  private setTrackingNumbersErrorFlag(key: InputErrorKey, on: boolean): void {
    const ctrl = this.form.get('trackingNumbers');
    if (!ctrl) return;

    const next = { ...(ctrl.errors ?? {}) } as Record<string, any>;
    if (on) {
      next[key] = true;
    } else {
      delete next[key];
    }
    ctrl.setErrors(Object.keys(next).length ? next : null);
    ctrl.updateValueAndValidity({ emitEvent: false });
  }
}
