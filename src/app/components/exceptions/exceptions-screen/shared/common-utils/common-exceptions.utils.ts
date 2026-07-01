import { Injectable } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { catchError, of, take, tap } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CurrentLocation } from 'src/app/core/models/admin';
import {
  AddToBatchResponse,
  FormTrackingNumber,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ERROR_MESSAGES } from '../../exceptions-form/sub-screens/exception-entry/exception-entry.constants';
import { REPRINT_LABEL } from '../common-constants.constants';

@Injectable({
  providedIn: 'root',
})
export class CommonExceptionsUtils {
  constructor(
    private commonUtils: CommonUtils,
    private exception: ExceptionsService,
    private fb: FormBuilder,
  ) {}

  getShipperId(trackingNum: string) {
    // Get Shipper Number from Tracking Number
    if (trackingNum.trim().substring(0, 2) === '1Z') {
      return trackingNum.substring(
        trackingNum.indexOf('1Z') + 2,
        trackingNum.indexOf('1Z') + 8,
      );
    } else {
      return null;
    }
  }

  checkAddToBatchErrors(
    currTrackingNum: FormTrackingNumber,
    result: AddToBatchResponse,
    form: FormGroup,
  ) {
    const trackingCtrl = form.get('trackingNumbers');

    // Guard currTrackingNum.errors
    if (!currTrackingNum.errors) {
      (currTrackingNum as any).errors = {};
    }
    // 500 -> show banner and exit
    if (result?.error?.code === 500) {
      this.commonUtils.updateBannerType(BANNER_TYPE.API_ERROR);
      return;
    }
    // Only handle 400s here
    if (!result?.error || result.error.code !== 400) {
      return;
    }

    const message = result.error.message;

    switch (message) {
      case ERROR_MESSAGES.INVALID_ACCOUNT: {
        currTrackingNum.errors.invalidError = true;

        if (trackingCtrl) {
          const prior = trackingCtrl.errors || {};
          trackingCtrl.setErrors({ ...prior, invalidAccount: true });
        }
        break;
      }
      case ERROR_MESSAGES.INVALID_TRACKING_NUMBER: {
        // per-item only (unit test asserts per-item flag)
        currTrackingNum.errors.invalidShipperNumber = true;
        if (trackingCtrl) {
          const prior = trackingCtrl.errors || {};
          trackingCtrl.setErrors({ ...prior, invalidTrackingNumber: true });
        }
        (currTrackingNum.errors as any)['invalidShipperID'] = true;
        break;
      }
      case ERROR_MESSAGES.TRACKING_EXISTS: {
        currTrackingNum.errors.existsError = true;
        if (trackingCtrl) {
          const prior = trackingCtrl.errors || {};
          trackingCtrl.setErrors({ ...prior, duplicateAccount: true });
        }
        break;
      }
      case ERROR_MESSAGES.FULL_BATCH: {
        currTrackingNum.errors.fullBatch = true;
        if (trackingCtrl) {
          const prior = trackingCtrl.errors || {};
          trackingCtrl.setErrors({ ...prior, fullBatch: true });
        }
        break;
      }
      case ERROR_MESSAGES.INTERCEPT_ERROR: {
        currTrackingNum.errors.intercept = true;
        if (trackingCtrl) {
          const prior = trackingCtrl.errors || {};
          trackingCtrl.setErrors({ ...prior, interceptError: true });
        }
        break;
      }
      default:
        // Unknown/unsupported 400 message — do nothing.
        break;
    }
  }

  reprintLabels(trackingNumber: string, selectedServiceLevel: string) {
    this.commonUtils.updateLoadingModal(true);
    return this.exception
      .reprintExceptionsLabel(trackingNumber, selectedServiceLevel)
      .pipe(
        take(1),
        tap((val) => {
          this.commonUtils.convertBase64toPdf(val.response, trackingNumber);
        }),
        catchError((response) => {
          if (response.error === 401) {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_UNAUTHORIZED);
          } else {
            this.commonUtils.updateBannerType400Error(
              REPRINT_LABEL.FAILED_DOWNLOAD,
            );
            this.commonUtils.updateLoadingModal(false);
          }
          return of({ response: '' });
        }),
      );
  }

  initializeForm(loc: CurrentLocation) {
    const addExceptionsForm = this.fb.group({
      eventType: [null, Validators.compose([Validators.required])],
      reason: [null, Validators.compose([Validators.required])],
      type: [null, Validators.compose([Validators.required])],
      select: [null, Validators.compose([Validators.required])],
      remarks: [],
      // Currently input Tracking number (just string)
      currentTrackingNumber: [
        null,
        Validators.compose([Validators.maxLength(18)]),
      ],
      trackingNumbers: [
        [],
        Validators.compose([
          Validators.required,
          (ctrl) => {
            const items = (ctrl.value as FormTrackingNumber[]) ?? [];
            if (!Array.isArray(items) || items.length === 0) {
              return null;
            }

            const hasMissing = items.some((i) => i?.errors?.missingShipperId);

            const hasInvalid =
              items.some((i) => i?.errors?.invalidError) ||
              items.some((i) => i?.errors?.invalidShipperNumber) ||
              items.some((i) => (i?.errors as any)?.invalidShipperId) ||
              items.some((i) => (i?.errors as any)?.invalidShipperID);

            const hasDuplicate = items.some((i) => i?.errors?.existsError);
            const hasFullBatch = items.some((i) => i?.errors?.fullBatch);
            const hasIntercept = items.some((i) => i?.errors?.intercept);

            const aggregated: Record<string, true> = {};
            if (hasMissing) aggregated.missingShipperId = true;
            if (hasInvalid) aggregated.invalidTrackingNumber = true;
            if (hasDuplicate) aggregated.duplicateAccount = true;
            if (hasFullBatch) aggregated.fullBatch = true;
            if (hasIntercept) aggregated.interceptError = true;

            return Object.keys(aggregated).length ? aggregated : null;
          },
        ]),
      ],

      // Full list of tracking number objects required for submit api
      trackingNumbersSummary: [],

      // Address Forms (disabled by default)
      originalCustomer: this.rtsForm(),
      newCustomer: this.rtsForm(),

      // Flags from BE used to verify correct values on submit api
      showFutureDate: [],
      showAddressCorrScreen: [],
      showRTSAddInfoScreen: [],
      enterpriseDeniedValues: [[]],
      ddo: false,
    });

    // Disable Address Forms by default
    addExceptionsForm.get('originalCustomer')?.disable();
    addExceptionsForm.get('newCustomer')?.disable();

    // Call removeRequiredState when location is not null
    if (loc.location !== null) {
      this.removeRequiredState(loc, addExceptionsForm);
    }
    return addExceptionsForm;
  }

  private rtsForm() {
    return this.fb.group({
      customerName: [
        null,
        Validators.compose([Validators.required, Validators.maxLength(25)]),
      ],
      streetName: [
        null,
        Validators.compose([Validators.required, Validators.maxLength(30)]),
      ],
      polDivOne: [
        null,
        Validators.compose([Validators.required, Validators.maxLength(2)]),
      ],
      polDivTwo: [
        null,
        Validators.compose([Validators.required, Validators.maxLength(30)]),
      ],
      polDivThree: [null, Validators.compose([Validators.maxLength(30)])],
      postalCode: [
        null,
        Validators.compose([Validators.required, Validators.maxLength(8)]),
      ],
      country: [null],
      countryShortCode: [null, Validators.compose([Validators.required])],
      prefilled: [false],
    });
  }

  private removeRequiredState(loc: CurrentLocation, form: FormGroup) {
    // European countries should not have state/province required (all values in
    // R16 group or part of that group in general)
    if (
      this.commonUtils.isStateProvinceOptional(
        loc.location?.address?.isoCode,
        loc.groupCode,
        loc.location?.locationCode,
      )
    ) {
      form.get('originalCustomer')?.get('polDivOne')?.clearValidators();
      form.get('newCustomer')?.get('polDivOne')?.clearValidators();
    }
    form.updateValueAndValidity();
  }
}
