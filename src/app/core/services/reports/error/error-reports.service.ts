import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  GroupErrorReports,
  LocationErrorReports,
} from 'src/app/core/models/reports/error-reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class ErrorReportsService {
  readonly baseUrl = environment.apiUrl.concat('');

  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   * Get Location Error Report Data
   *
   * @return {*}  {Observable<RetailActivityReport>}
   * @memberof ErrorReportsService
   */
  getLocationErrorReport(): Observable<LocationErrorReports> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<LocationErrorReports>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<LocationErrorReports>(
          error,
          error.error.code,
          'Report Service: Get Location Error Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   * Get Location Error Report Data
   *
   * @return {*}  {Observable<RetailActivityReport>}
   * @memberof ErrorReportsService
   */
  getGroupErrorReport(): Observable<GroupErrorReports> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<GroupErrorReports>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GroupErrorReports>(
          error,
          error.error.code,
          'Report Service: Get Group Error Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
}
