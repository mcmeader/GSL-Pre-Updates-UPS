import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  CompleteFlexTestRequest,
  CompleteFlexTestResponse,
  CompleteTaskRequest,
  CompleteTaskResponse,
  EnhancedInboundScanRequest,
  EnhancedInboundScanResponse,
  NewTrackingNumberRequest,
  NewTrackingNumberResponse,
} from "@models/inbound/enhanced-inbound-scan";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class EnhancedInboundScanService {
  private readonly _http = inject(HttpClient);
  private readonly _errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat("");

  addEnhancedInboundScan(
    enhancedInboundScanRequest: EnhancedInboundScanRequest,
  ): Observable<EnhancedInboundScanResponse> {
    return this._http
      .post<EnhancedInboundScanResponse>(
        this.baseUrl.concat(""),
        enhancedInboundScanRequest,
      )
      .pipe(
        take(1),
        catchError((error) => {
          return this._errorHandler.handleError<EnhancedInboundScanResponse>(
            error,
            error.error.code,
            "EnhancedInboundScan Service: add Enhanced InboundScan",
            BANNER_TYPE.API_400_ERROR,
            {} as EnhancedInboundScanResponse,
          );
        }),
      );
  }

  completeTask(
    completeTaskRequest: CompleteTaskRequest,
  ): Observable<CompleteTaskResponse> {
    return this._http
      .post<CompleteTaskResponse>(this.baseUrl.concat(""), completeTaskRequest)
      .pipe(
        take(1),
        catchError((error) => {
          return this._errorHandler.handleError<CompleteTaskResponse>(
            error,
            error.error.code,
            "EnhancedInboundScan Service: CompleteTask",
            BANNER_TYPE.API_400_ERROR,
            {} as CompleteTaskResponse,
          );
        }),
      );
  }

  completeFlexTest(
    completeFlexTestRequest: CompleteFlexTestRequest,
  ): Observable<CompleteFlexTestResponse> {
    return this._http
      .post<CompleteFlexTestResponse>(
        this.baseUrl.concat(""),
        completeFlexTestRequest,
      )
      .pipe(
        take(1),
        catchError((error) => {
          return this._errorHandler.handleError<CompleteFlexTestResponse>(
            error,
            error.error.code,
            "EnhancedInboundScan Service: Complete flex test",
            BANNER_TYPE.API_400_ERROR,
            {} as CompleteFlexTestResponse,
          );
        }),
      );
  }

  newTrackingNumber(
    newTrackingNumberRequest: NewTrackingNumberRequest,
  ): Observable<NewTrackingNumberResponse> {
    return this._http
      .post<NewTrackingNumberResponse>(
        this.baseUrl.concat(
          "/enhanced-inbound-scan/complete-task/new-tracking-number",
        ),
        newTrackingNumberRequest,
      )
      .pipe(
        take(1),
        catchError((error) => {
          return this._errorHandler.handleError<NewTrackingNumberResponse>(
            error,
            error.error.code,
            "EnhancedInboundScan Service: New TrackingNumber",
            BANNER_TYPE.API_400_ERROR,
            {} as NewTrackingNumberResponse,
          );
        }),
      );
  }
}
