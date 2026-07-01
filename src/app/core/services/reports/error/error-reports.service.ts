import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  GroupErrorReports,
  LocationErrorReports,
} from "@models/reports/error-reports.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class ErrorReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getGroupErrorReport(): Observable<GroupErrorReports> {
    return this.http.get<GroupErrorReports>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GroupErrorReports>(
          error,
          error.error.code,
          "Report Service: Get Group Error Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getLocationErrorReport(): Observable<LocationErrorReports> {
    return this.http.get<LocationErrorReports>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<LocationErrorReports>(
          error,
          error.error.code,
          "Report Service: Get Location Error Report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }
}
