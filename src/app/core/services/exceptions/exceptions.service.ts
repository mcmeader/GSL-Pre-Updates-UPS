import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { EMPTY, Observable } from 'rxjs';
import { catchError, filter, finalize, take } from 'rxjs/operators';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { environment } from 'src/environments/environment';
import {
  ExceptionsBuildingScanBody,
  RecentScansResponse,
} from '../../models/exceptions/exceptions-building-scan.model';
import { PrintLabel } from '../../models/exceptions/exceptions-page/exceptions-summary.model';
import { GetInterceptSummary } from '../../models/exceptions/intercepts.model';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class ExceptionsService {
  baseUrl = environment.apiUrl.concat('');

  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   * Get intercept summary by location
   *
   * @return {*}  {Observable<GetInterceptSummary>}
   * @memberof ExceptionsService
   */
  getInterceptSummary(
    locationCode: string,
    type: string,
    reason: string,
    dateFrom: string,
    dateTo: string,
    status: string,
  ): Observable<GetInterceptSummary> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<GetInterceptSummary>(this.baseUrl.concat(''), {
        params: {
          locationCode: locationCode,
          type: type,
          reason: reason,
          dateFrom: dateFrom,
          dateTo: dateTo,
          status: status,
        },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetInterceptSummary>(
            error,
            error.status,
            'Exceptions Service: Get Intercept Summary',
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Get All Recent Scans by Location
   *
   * @return {*}  {Observable<RecentScansResponse>}
   * @memberof ExceptionsService
   */
  getRecentScans(locationCode: string): Observable<RecentScansResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<RecentScansResponse>(this.baseUrl.concat(''), {
        headers: { location: locationCode },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<RecentScansResponse>(
            error,
            error.status,
            'Exceptions Service: Get Recent Scans',
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Create a new building scan exception with provided body
   *
   * @return {*}  {Observable<void>}
   * @memberof ExceptionsService
   */
  createBuildingScan(
    body: ExceptionsBuildingScanBody,
  ): Observable<ExceptionsBuildingScanBody> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<ExceptionsBuildingScanBody>(this.baseUrl.concat(''), {
        buildingScan: body,
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ExceptionsBuildingScanBody>(
            error,
            error.status,
            'Exceptions Service: Building Scan Exceptions',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        filter((value) => !!value),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Get shipping labels from passed in sticker id
   *
   * @return {*}  {Observable<GetPrintShippingLabel>}
   * @memberof ExceptionsService
   */
  printShippingLabel(label: string): Observable<{ response: string }> {
    if (!label || label.trim().length === 0) {
      return EMPTY;
    }
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<{ response: string }>(this.baseUrl.concat(''), {
        printShippingLabel: [
          {
            stickerId: label,
          },
        ],
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<{ response: string }>(
            error,
            error.status,
            'Exceptions Service: Print Shipping label',
          ),
        ),
        filter((value) => !!value),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Reprint Shipping Label from Exceptions Page based on tracking number
   *
   * @return {*}  {Observable<GetPrintShippingLabel>}
   * @memberof ExceptionsService
   */
  reprintExceptionsLabel(
    trackingNumber: string,
    serviceLevel: string,
  ): Observable<{ response: string }> {
    //Loading Modal is handled in parent class since multiple of these calls may be called at once
    //Error Modal is also handled in parent class
    return this.http
      .get<{
        response: string;
      }>(this.baseUrl.concat(''), {
        params: {
          trackingNo: trackingNumber,
          selectedServiceLevel: serviceLevel,
        },
      })
      .pipe(take(1));
  }

  /**
   * Print RTS,ADL,ICN label from Exceptions Page based on txId and type
   *
   * @return {*}  {Observable<GetPrintShippingLabel>}
   * @memberof ExceptionsService
   */
  printOtherExceptionsLabel(
    label: PrintLabel,
  ): Observable<{ response: string }> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<{ response: string }>(this.baseUrl.concat(''), {
        params: { txID: label.txID, labelType: label.labelType },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<{ response: string }>(
            error,
            error.status,
            'Exceptions Service: Print Other Exceptions Label',
          ),
        ),
        filter((value) => !!value),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
