import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, filter, finalize, Observable, of, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  AddToBatchRequest,
  AddToBatchResponse,
  AddToBatchResponseBody,
  GetExceptionEventTypes,
  GetExceptionReasons,
  GetExceptionResolutions,
  GetExceptionStatuses,
  ValidateSubmitRequestBody,
  ValidateSubmitResponse,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import {
  ExceptionSubmitRequest,
  ExceptionSubmitResponse,
  ServiceLevelResponse,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { ExceptionsTableResponse } from 'src/app/core/models/exceptions/exceptions-page/exceptions-table.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class ExceptionsScreenService {
  baseUrl = environment.apiUrl.concat('');

  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   * Get exception eventTypes
   *
   * @return {*}  {Observable<GetExceptionReasons>}
   * @memberof ExceptionsService
   */
  getExceptionEventTypes(): Observable<GetExceptionEventTypes> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<GetExceptionEventTypes>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetExceptionEventTypes>(
          error,
          error.status,
          'Exceptions Screen Service: Error obtaining Event Types',
          BANNER_TYPE.EXCEPTION_EVENT_TYPES_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   * Get exception reasons by eventCode
   *
   * @return {*}  {Observable<GetExceptionReasons>}
   * @memberof ExceptionsService
   */
  getExceptionReasons(eventCode: string): Observable<GetExceptionReasons> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<GetExceptionReasons>(this.baseUrl.concat(''), {
        params: {
          eventCode: eventCode,
        },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetExceptionReasons>(
            error,
            error.status,
            'Exceptions Screen Service: Error obtaining Reasons',
            BANNER_TYPE.EXCEPTION_REASONS_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Get exception resolutions by reasonCode
   *
   * @return {*}  {Observable<GetExceptionResolutions>}
   * @memberof ExceptionsService
   */
  getExceptionResolutions(
    reasonCode: string,
  ): Observable<GetExceptionResolutions> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<GetExceptionResolutions>(this.baseUrl.concat(''), {
        params: {
          reasonCode: reasonCode,
        },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetExceptionResolutions>(
            error,
            error.status,
            'Exceptions Screen Service: Error obtaining Resolutions',
            BANNER_TYPE.EXCEPTION_RESOLUTION_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Get exception statuses by reasonCode
   *
   * @return {*}  {Observable<GetExceptionStatuses>}
   * @memberof ExceptionsService
   */
  getExceptionStatuses(reasonCode: string): Observable<GetExceptionStatuses> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<GetExceptionStatuses>(this.baseUrl.concat(''), {
        params: {
          reasonCode: reasonCode,
        },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetExceptionStatuses>(
            error,
            error.status,
            'Exceptions Screen Service: Error obtaining Statuses',
            BANNER_TYPE.EXCEPTION_STATUSES_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Validate exceptions by locationCode
   *
   * @return {*}  {Observable<PostExceptionBatchResponse>}
   * @memberof ExceptionsService
   */
  addToBatch(
    locationCode: string,
    batch: AddToBatchRequest,
  ): Observable<AddToBatchResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<AddToBatchResponseBody>(this.baseUrl.concat(''), batch, {
        headers: {
          location: locationCode,
        },
      })
      .pipe(
        take(1),
        catchError((error) => {
          //If 400 error it will be handled in child observable
          if (error.error.code !== 400) {
            return this.errorHandler.handleError<AddToBatchResponseBody>(
              error,
              error.status,
              'Exceptions Screen Service: Error attempting to create Exception Batch',
            );
          } else {
            return of(error);
          }
        }),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Submit exception batch by locationCode
   *
   * @return {*}  {Observable<PostExceptionSubmitResponse>}
   * @memberof ExceptionsService
   */
  submitException(
    locationCode: string,
    batch: ExceptionSubmitRequest,
  ): Observable<ExceptionSubmitResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<ExceptionSubmitResponse>(this.baseUrl.concat(''), batch, {
        headers: {
          location: locationCode,
        },
      })
      .pipe(
        take(1),
        catchError((response: HttpErrorResponse) => {
          return this.errorHandler.handleError<ExceptionSubmitResponse>(
            response,
            response.status,
            'Exceptions Screen Service: Error attempting to create Exception Batch',
            BANNER_TYPE.API_400_ERROR,
          );
        }),
        filter((value) => !!value),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Get Data for Exceptions Table
   *
   * @return {*}  {Observable<ExceptionsTableResponse>}
   * @memberof ExceptionsService
   */
  getExceptionsTable() {
    this.commonUtils.updateLoadingModal(true);
    //Since this request takes a long time, lock update modal from disabling until done
    this.commonUtils.lockUpdateLoadingModal(true);
    return this.http.get<ExceptionsTableResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<ExceptionsTableResponse>(
          error,
          error.status,
          'Exceptions Screen Service: Get Exceptions Table',
        ),
      ),
      finalize(() => {
        //Unlock loading modal when done
        this.commonUtils.lockUpdateLoadingModal(false);
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   * Get List of Available Service Levels
   *
   * @return {*}  {Observable<SeviceLevelResponse>}
   * @memberof ExceptionsService
   */
  getServiceLevels() {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<ServiceLevelResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<ServiceLevelResponse>(
          error,
          error.status,
          'Exceptions Screen Service: Get Service Level Types',
          BANNER_TYPE.EXCEPTION_SERVICE_LEVELS_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   * Validate path to send user to based on reason, event type and status/resolution
   *
   * @return {*}  {Observable<PostExceptionBatchResponse>}
   * @memberof ExceptionsService
   */
  getValidateSubmit(
    location: string,
    batch: ValidateSubmitRequestBody,
  ): Observable<ValidateSubmitResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<ValidateSubmitResponse>(this.baseUrl.concat(''), {
        headers: {
          location,
        },
        params: { ...batch },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ValidateSubmitResponse>(
            error,
            error.status,
            'Exceptions Screen Service: Validate Submit Request',
            BANNER_TYPE.EXCEPTION_VALIDATE_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
