import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  ExceptionScanRequest,
  ExceptionScanResponse,
  HeavyGoodsForecastRequest,
  HeavyGoodsForecastResponse,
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
export class OtherReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getExceptionScansReport(
    exceptionScanRequest: ExceptionScanRequest,
  ): Observable<ExceptionScanResponse> {
    return this.http
      .get<ExceptionScanResponse>(this.baseUrl.concat(""), {
        params: { ...exceptionScanRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ExceptionScanResponse>(
            error,
            error.error.code,
            "OtherReports Service: Exception Scans Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getHeavyGoodsForecastReport(
    heavyGoodsForecastRequest: HeavyGoodsForecastRequest,
  ): Observable<HeavyGoodsForecastResponse> {
    return this.http
      .get<HeavyGoodsForecastResponse>(this.baseUrl.concat(""), {
        params: { ...heavyGoodsForecastRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<HeavyGoodsForecastResponse>(
            error,
            error.error.code,
            "OtherReports Service: HeavyGoodsForecast Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
