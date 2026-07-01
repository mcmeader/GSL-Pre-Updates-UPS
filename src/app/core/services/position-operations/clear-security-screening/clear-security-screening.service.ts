import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import type { ApiStatusResponse } from "@common-models/api.common.model";
import type {
  ClearCommodityRequest,
  ClearSecurityRequest,
  CommodityVerificationResponse,
  SecurityScreeningMethodResponse,
} from "@models/position-operations/clear-security-screening.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class ClearSecurityScreeningService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat(
    "/position-based-operation/clear-security-scan",
  );

  getCommodityVerification(): Observable<CommodityVerificationResponse> {
    return this._http
      .get<CommodityVerificationResponse>(this.baseUrl.concat(""))
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<CommodityVerificationResponse>(
            error,
            error.error.code,
            "ClearSecurityScreening Service: Commodity Verification",
            BANNER_TYPE.COMM_VERIF,
          ),
        ),
      );
  }

  submitClearSecurity(
    clearSecurityRequest: ClearSecurityRequest,
  ): Observable<ApiStatusResponse> {
    return this._http
      .post<ApiStatusResponse>(this.baseUrl.concat(""), clearSecurityRequest)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<ApiStatusResponse>(
            error,
            error.error.code,
            "ClearSecurityScreening Service: Submit clear security",
            BANNER_TYPE.API_400_ERROR,
            {} as ApiStatusResponse,
          ),
        ),
      );
  }

  submitClearCommodity(
    clearCommodityRequest: ClearCommodityRequest,
  ): Observable<ApiStatusResponse> {
    return this._http
      .post<ApiStatusResponse>(this.baseUrl.concat(""), clearCommodityRequest)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<ApiStatusResponse>(
            error,
            error.error.code,
            "ClearSecurityScreening Service: Submit clear commodity verification",
            BANNER_TYPE.API_400_ERROR,
            {} as ApiStatusResponse,
          ),
        ),
      );
  }

  getSecurityScreeningMethods(): Observable<SecurityScreeningMethodResponse> {
    return this._http
      .get<SecurityScreeningMethodResponse>(this.baseUrl.concat(""))
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<SecurityScreeningMethodResponse>(
            error,
            error.error.code,
            "ClearSecurityScreening Service: Security Screening Method",
            BANNER_TYPE.CLEAR_SEC_SCREENING,
          ),
        ),
      );
  }
}
