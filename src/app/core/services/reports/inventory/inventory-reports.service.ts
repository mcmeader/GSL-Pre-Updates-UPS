import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  GroupInventoryReport,
  LocationInventoryReport,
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
export class InventoryReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getGroupInventoryReport(): Observable<GroupInventoryReport> {
    return this.http.get<GroupInventoryReport>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GroupInventoryReport>(
          error,
          error.error.code,
          "InventoryReports Service: Get group inventory report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }

  getLocationInventoryReport(): Observable<LocationInventoryReport> {
    return this.http.get<LocationInventoryReport>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<LocationInventoryReport>(
          error,
          error.error.code,
          "InventoryReports Service: Get location inventory report",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
    );
  }
}
