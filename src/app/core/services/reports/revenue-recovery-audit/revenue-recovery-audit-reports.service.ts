import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  RevenueRecoveryAuditRequest,
  RevenueRecoveryAuditResponse,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class RevenueRecoveryAuditReportsService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   *Get Revenue Recovery Audit report
   * @return {*}  {Observable<RevenueRecoveryAuditResponse>}
   * @memberof RevenueRecoveryAuditReportsService
   */
  getRevenueRecoveryAuditReport(
    revenueRecoveryAuditRequest: RevenueRecoveryAuditRequest,
  ): Observable<RevenueRecoveryAuditResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<RevenueRecoveryAuditResponse>(this.baseUrl.concat(''), {
        params: { ...revenueRecoveryAuditRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<RevenueRecoveryAuditResponse>(
            error,
            error.error.code,
            'RevenueRecoveryAuditReports Service: Revenue Recovery Audit Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
