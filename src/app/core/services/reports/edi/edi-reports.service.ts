import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  EDIErrorReportResponse,
  EDIGroupReportResponse,
  EDIReportResponse,
  GroupErrorReportResponse,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class EdiReportsService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}
  /**
   *Get edi report
   * @return {*}  {Observable<EDIReportResponse>}
   * @memberof EdiReportsService
   */
  getEdiReport(): Observable<EDIReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<EDIReportResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<EDIReportResponse>(
          error,
          error.error.code,
          'EdiReports Service: EDI Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
  /**
   *Get edi group report
   * @return {*}  {Observable<EDIGroupReportResponse>}
   * @memberof EdiReportsService
   */
  getEdiGroupReport(): Observable<EDIGroupReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<EDIGroupReportResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<EDIGroupReportResponse>(
          error,
          error.error.code,
          'EdiReports Service: EDI Group Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   *Get edi error report
   * @return {*}  {Observable<EDIErrorReportResponse>}
   * @memberof EdiReportsService
   */
  getEdiErrorReport(): Observable<EDIErrorReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<EDIErrorReportResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<EDIErrorReportResponse>(
          error,
          error.error.code,
          'EdiReports Service: EDI Error Report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
  /**
   *Get group error report
   * @return {*}  {Observable<GroupErrorReportResponse>}
   * @memberof EdiReportsService
   */
  getGroupErrorReport(): Observable<GroupErrorReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<GroupErrorReportResponse>(this.baseUrl.concat(''))
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GroupErrorReportResponse>(
            error,
            error.error.code,
            'EdiReports Service: Group Error Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
