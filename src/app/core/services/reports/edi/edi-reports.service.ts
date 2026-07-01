import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  EDIErrorReportResponse,
  EDIGroupReportResponse,
  EDIReportResponse,
  GroupErrorReportResponse,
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
export class EdiReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getEdiErrorReport(): Observable<EDIErrorReportResponse> {
    return this.http.get<EDIErrorReportResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<EDIErrorReportResponse>(
          error,
          error.error.code,
          "EdiReports Service: EDI Error Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getEdiGroupReport(): Observable<EDIGroupReportResponse> {
    return this.http.get<EDIGroupReportResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<EDIGroupReportResponse>(
          error,
          error.error.code,
          "EdiReports Service: EDI Group Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getEdiReport(): Observable<EDIReportResponse> {
    return this.http.get<EDIReportResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<EDIReportResponse>(
          error,
          error.error.code,
          "EdiReports Service: EDI Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getGroupErrorReport(): Observable<GroupErrorReportResponse> {
    return this.http
      .get<GroupErrorReportResponse>(this.baseUrl.concat(""))
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GroupErrorReportResponse>(
            error,
            error.error.code,
            "EdiReports Service: Group Error Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
