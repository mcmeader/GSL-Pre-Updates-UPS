import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type { PackageStatusResponse } from "@models/package-status-details.model";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { CommonUtils } from "../../utils/common/common.utils";
import { ErrorhandleService } from "../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class PackageStatusService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");

  getPackageStatus(trackingNumber: string): Observable<PackageStatusResponse> {
    return this._http
      .post<PackageStatusResponse>(
        this.baseUrl.concat(`/trackingnumber/${trackingNumber}`),
        {},
      )
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<PackageStatusResponse>(
            error,
            error.error.code,
            "PackageStatusService: get package status",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
