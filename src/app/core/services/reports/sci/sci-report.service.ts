import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import type {
  SCIErrorReportResponse,
  SCIReportResponse,
} from "@models/reports/reports.model";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class SciReportService {
  private readonly http = inject(HttpClient);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");

  getSciErrorReport(): Observable<SCIErrorReportResponse> {
    return this.http.get<SCIErrorReportResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<SCIErrorReportResponse>(
          error,
          error.error.code,
          "EdiReports Service: SCI Error Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getSciReport(): Observable<SCIReportResponse> {
    return this.http.get<SCIReportResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<SCIReportResponse>(
          error,
          error.error.code,
          "EdiReports Service: SCI Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }
}
