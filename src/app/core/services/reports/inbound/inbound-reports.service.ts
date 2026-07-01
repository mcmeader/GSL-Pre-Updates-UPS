import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { environment } from "src/app/environments/environment";

import type {
  InboundExtractRequest,
  InboundExtractResponse,
  WarehouseScanReportRequest,
  WarehouseScanReportResponse,
} from "@models/reports/reports.model";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class InboundReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getInboundExtractReport(
    inboundExtractRequest: InboundExtractRequest,
  ): Observable<InboundExtractResponse> {
    return this.http
      .get<InboundExtractResponse>(this.baseUrl.concat(""), {
        params: { ...inboundExtractRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<InboundExtractResponse>(
            error,
            error.error.code,
            "InboundReports Service: Inbound Extract Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getWareHouseScanReport(
    warehouseScanRequest: WarehouseScanReportRequest,
  ): Observable<WarehouseScanReportResponse> {
    return this.http
      .get<WarehouseScanReportResponse>(this.baseUrl.concat(""), {
        params: { ...warehouseScanRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<WarehouseScanReportResponse>(
            error,
            error.error.code,
            "InboundReports Service: Warehouse Scan Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
