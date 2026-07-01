import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  ExceptionScanRequest,
  ExceptionScanResponse,
  HeavyGoodsForecastRequest,
  HeavyGoodsForecastResponse,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class OtherReportsService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   *Get Exception Scan report
   * @return {*}  {Observable<ExceptionScanResponse>}
   * @memberof OtherReportsService
   */
  getExceptionScansReport(
    exceptionScanRequest: ExceptionScanRequest,
  ): Observable<ExceptionScanResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<ExceptionScanResponse>(this.baseUrl.concat(''), {
        params: { ...exceptionScanRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ExceptionScanResponse>(
            error,
            error.error.code,
            'OtherReports Service: Exception Scans Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *Get Exception Scan report
   * @return {*}  {Observable<HeavyGoodsForecastRequest>}
   * @memberof OtherReportsService
   */
  getHeavyGoodsForecastReport(
    heavyGoodsForecastRequest: HeavyGoodsForecastRequest,
  ): Observable<HeavyGoodsForecastResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<HeavyGoodsForecastResponse>(this.baseUrl.concat(''), {
        params: { ...heavyGoodsForecastRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<HeavyGoodsForecastResponse>(
            error,
            error.error.code,
            'OtherReports Service: HeavyGoodsForecast Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
