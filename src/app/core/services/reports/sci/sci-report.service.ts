import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  SCIErrorReportResponse,
  SCIReportResponse,
} from 'src/app/core/models/reports/reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class SciReportService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat('');
  /**
   *Get sci report
   * @return {*}  {Observable<SCIReportResponse>}
   * @memberof EdiReportsService
   */
  getSciReport(): Observable<SCIReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<SCIReportResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<SCIReportResponse>(
          error,
          error.error.code,
          'EdiReports Service: SCI Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   *Get SCI error report
   * @return {*}  {Observable<SCIErrorReportResponse>}
   * @memberof EdiReportsService
   */
  getSciErrorReport(): Observable<SCIErrorReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<SCIErrorReportResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<SCIErrorReportResponse>(
          error,
          error.error.code,
          'EdiReports Service: SCI Error Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
}
