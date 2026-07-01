import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  CompleteFlexTestRequest,
  CompleteFlexTestResponse,
  CompleteTaskRequest,
  CompleteTaskResponse,
  EnhancedInboundScanRequest,
  EnhancedInboundScanResponse,
  NewTrackingNumberRequest,
  NewTrackingNumberResponse,
} from '../../../models/inbound/enhanced-inbound-scan';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class EnhancedInboundScanService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);

  readonly baseUrl = environment.apiUrl.concat('');

  /**
   * add enhanced Inbound Scan
   * @return {*}  {Observable<EnhancedInboundScanResponse>}
   * @memberof EnhancedInboundScanService
   */
  addEnhancedInboundScan(
    enhancedInboundScanRequest: EnhancedInboundScanRequest,
  ): Observable<EnhancedInboundScanResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<EnhancedInboundScanResponse>(
        this.baseUrl.concat(''),
        enhancedInboundScanRequest,
      )
      .pipe(
        take(1),
        catchError((error) => {
          this._commonUtils.lockUpdateLoadingModal(false);
          this._commonUtils.updateLoadingModal(false);
          return this._errorHandler.handleError<EnhancedInboundScanResponse>(
            error,
            error.error.code,
            'EnhancedInboundScan Service: add Enhanced InboundScan',
            BANNER_TYPE.API_400_ERROR,
            {} as EnhancedInboundScanResponse,
          );
        }),
        finalize(() => {
          this._commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * complete Task
   * @return {*}  {Observable<CompleteTaskResponse>}
   * @memberof EnhancedInboundScanService
   */
  completeTask(
    completeTaskRequest: CompleteTaskRequest,
  ): Observable<CompleteTaskResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<CompleteTaskResponse>(this.baseUrl.concat(''), completeTaskRequest)
      .pipe(
        take(1),
        catchError((error) => {
          this._commonUtils.lockUpdateLoadingModal(false);
          this._commonUtils.updateLoadingModal(false);
          return this._errorHandler.handleError<CompleteTaskResponse>(
            error,
            error.error.code,
            'EnhancedInboundScan Service: CompleteTask',
            BANNER_TYPE.API_400_ERROR,
            {} as CompleteTaskResponse,
          );
        }),
      );
  }

  /**
   * complete flex test
   * @return {*}  {Observable<CompleteFlexTestResponse>}
   * @memberof EnhancedInboundScanService
   */
  completeFlexTest(
    completeFlexTestRequest: CompleteFlexTestRequest,
  ): Observable<CompleteFlexTestResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<CompleteFlexTestResponse>(
        this.baseUrl.concat(''),
        completeFlexTestRequest,
      )
      .pipe(
        take(1),
        catchError((error) => {
          this._commonUtils.lockUpdateLoadingModal(false);
          this._commonUtils.updateLoadingModal(false);
          return this._errorHandler.handleError<CompleteFlexTestResponse>(
            error,
            error.error.code,
            'EnhancedInboundScan Service: Complete flex test',
            BANNER_TYPE.API_400_ERROR,
            {} as CompleteFlexTestResponse,
          );
        }),
      );
  }

  /**
   * new tracking number
   * @return {*}  {Observable<NewTrackingNumberResponse>}
   * @memberof EnhancedInboundScanService
   */
  newTrackingNumber(
    newTrackingNumberRequest: NewTrackingNumberRequest,
  ): Observable<NewTrackingNumberResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<NewTrackingNumberResponse>(
        this.baseUrl.concat(
          '/enhanced-inbound-scan/complete-task/new-tracking-number',
        ),
        newTrackingNumberRequest,
      )
      .pipe(
        take(1),
        catchError((error) => {
          this._commonUtils.lockUpdateLoadingModal(false);
          this._commonUtils.updateLoadingModal(false);
          return this._errorHandler.handleError<NewTrackingNumberResponse>(
            error,
            error.error.code,
            'EnhancedInboundScan Service: New TrackingNumber',
            BANNER_TYPE.API_400_ERROR,
            {} as NewTrackingNumberResponse,
          );
        }),
      );
  }
}
