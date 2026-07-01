import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';

import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  InboundExtractRequest,
  InboundExtractResponse,
  WarehouseScanReportRequest,
  WarehouseScanReportResponse,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class InboundReportsService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   *Get Inbound Extract report
   * @return {*}  {Observable<InboundExtractResponse>}
   * @memberof EdiReportsService
   */
  getInboundExtractReport(
    inboundExtractRequest: InboundExtractRequest,
  ): Observable<InboundExtractResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<InboundExtractResponse>(this.baseUrl.concat(''), {
        params: { ...inboundExtractRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<InboundExtractResponse>(
            error,
            error.error.code,
            'InboundReports Service: Inbound Extract Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *Get warehouse Scan report
   * @return {*}  {Observable<WarehouseScanResponse>}
   * @memberof EdiReportsService
   */
  getWareHouseScanReport(
    warehouseScanRequest: WarehouseScanReportRequest,
  ): Observable<WarehouseScanReportResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<WarehouseScanReportResponse>(this.baseUrl.concat(''), {
        params: { ...warehouseScanRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<WarehouseScanReportResponse>(
            error,
            error.error.code,
            'InboundReports Service: Warehouse Scan Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
