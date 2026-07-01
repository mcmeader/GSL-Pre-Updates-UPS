import { inject, Injectable } from '@angular/core';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from '../../../utils/common/common.utils';
import { ErrorMessageService } from '../error-message/errormessage.service';
import { VARIOUS_ERRORS } from './errorhandle.constants';

@Injectable({
  providedIn: 'root',
})
export class ErrorhandleService {
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorMessageService = inject(ErrorMessageService);

  /**
   *Handles any error responses from BE and prints to console.
   *
   * @template T
   * @param {*} error
   * @param {string} [operation='operation']
   * @param {T} [result]
   * @return {*}
   * @memberof ErrorhandleService
   */
  public handleError<T>(
    errorResponse: any,
    code: number | null,
    operation = 'operation',
    bannerMessage: BANNER_TYPE = BANNER_TYPE.API_ERROR,
    result?: T,
  ) {
    //In case there is an array of errors
    const message =
      errorResponse?.error?.errors?.length > 0
        ? errorResponse?.error?.errors[0]?.message
        : errorResponse?.error?.message;
    if (errorResponse && code) {
      switch (code) {
        case 404:
          this.commonUtils.updateBannerType(BANNER_TYPE.API_NOT_FOUND);
          break;
        case 401:
          this.commonUtils.updateBannerType(BANNER_TYPE.API_UNAUTHORIZED);
          break;
        case 403:
          this.commonUtils.updateBannerType(BANNER_TYPE.API_FORBIDDEN);
          break;
        case 400:
        case 409:
        case 500:
          //If no specific error set try to set error message from BE
          if (message != null) {
            switch (bannerMessage) {
              case BANNER_TYPE.TABLE_DATA_ERROR:
                this.handleTableDataError(message);
                break;
              case BANNER_TYPE.API_400_ERROR:
                this.handle400Error(message);
                break;
            }
          } else {
            this.commonUtils.updateBannerType(BANNER_TYPE.API_ERROR);
          }
          break;
        default:
          this.commonUtils.updateBannerType(bannerMessage);
          break;
      }

      // TODO: send the error to remote logging infrastructure
      console.error(errorResponse); // log to console instead

      // TODO: better job of transforming error for user consumption
      this.log(`${operation} failed: ${errorResponse?.error?.message}`);
    }

    // Let the app keep running by returning an empty result.
    return of(result as T);
  }

  private log(message: string) {
    this.errorMessageService.add(`Service ${message}`);
  }

  private handleTableDataError(message: string) {
    //If specific BE message (as an error), then show no data available instead
    if (
      message === 'No Results Found' ||
      message === 'No Data Available' ||
      message === 'No Loads Found'
    ) {
      this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
    } else {
      this.commonUtils.updateBannerType(BANNER_TYPE.TABLE_DATA_ERROR);
    }
  }

  private handle400Error(message: string) {
    //Check for any of these BE error codes just in case.  NOT sure how many may ACTUALLY return though
    switch (true) {
      case message.includes('dl.uldnum.invalid'):
        this.commonUtils.updateBannerType(BANNER_TYPE.INVALID_ULD);
        break;
      case message.includes('clsulo.doesNotExist'):
        this.commonUtils.updateBannerType400Error(VARIOUS_ERRORS.NO_LOAD);
        break;
      case message.includes('l.sealNum.empty'):
        this.commonUtils.updateBannerType400Error(VARIOUS_ERRORS.MISSING_SEAL);
        break;
      case message.includes('add2ulo.sealNumber.dup'):
        this.commonUtils.updateBannerType400Error(
          VARIOUS_ERRORS.DUPLICATE_SEAL,
        );
        break;
      case message.includes('clsulo.invalid'):
        this.commonUtils.updateBannerType400Error(
          VARIOUS_ERRORS.INCORRECT_LOAD,
        );
        break;
      case message.includes('tv/sv.invalid'):
        this.commonUtils.updateBannerType400Error(
          VARIOUS_ERRORS.INVALID_NUMBER,
        );
        break;
      case message.includes('remFromUld.notImplemented'):
        this.commonUtils.updateBannerType400Error(
          VARIOUS_ERRORS.SEAL_NOT_FOUND,
        );
        break;
      case message.includes('add2ulo.7Days'):
        this.commonUtils.updateBannerType400Error(VARIOUS_ERRORS.SORT_DATE);
        break;
      case message.includes('auditScan.failed'):
        this.commonUtils.updateBannerType400Error(
          VARIOUS_ERRORS.UNRESOLVED_EXCEPTION,
        );
        break;
      case message.includes('clearScan.loc.doesNotExist'):
        this.commonUtils.updateBannerType400Error(
          VARIOUS_ERRORS.LOCATION_NOT_FOUND,
        );
        break;
      default:
        this.commonUtils.updateBannerType400Error(message);
        break;
    }
  }
}
