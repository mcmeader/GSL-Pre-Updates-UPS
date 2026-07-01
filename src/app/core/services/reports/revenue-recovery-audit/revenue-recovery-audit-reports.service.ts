import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  RevenueRecoveryAuditRequest,
  RevenueRecoveryAuditResponse,
} from "@models/reports/reports.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class RevenueRecoveryAuditReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getRevenueRecoveryAuditReport(
    revenueRecoveryAuditRequest: RevenueRecoveryAuditRequest,
  ): Observable<RevenueRecoveryAuditResponse> {
    return this.http
      .get<RevenueRecoveryAuditResponse>(this.baseUrl.concat(""), {
        params: { ...revenueRecoveryAuditRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<RevenueRecoveryAuditResponse>(
            error,
            error.error.code,
            "RevenueRecoveryAuditReports Service: Revenue Recovery Audit Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
