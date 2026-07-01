import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  EquipmentNumRequest,
  EquipmentNumResponse,
  ManifestRequest,
  ManifestResponse,
  OutboundExtractRequest,
  OutboundExtractResponse,
  OutboundScanRequest,
  OutboundScanResponse,
  UldExtractRequest,
  UldExtractResponse,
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
export class PositionBasedReportsService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat(
    "/gsl-report-management/",
  );

  getOutboundExtractReport(
    outboundExtractRequest: OutboundExtractRequest,
  ): Observable<OutboundExtractResponse> {
    return this.http
      .get<OutboundExtractResponse>(this.baseUrl.concat(""), {
        params: { ...outboundExtractRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<OutboundExtractResponse>(
            error,
            error.error.code,
            "PositionBasedReports Service: Outbound Extract Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
  getOutboundScanReport(
    outboundScanRequest: OutboundScanRequest,
  ): Observable<OutboundScanResponse> {
    return this.http
      .get<OutboundScanResponse>(this.baseUrl.concat(""), {
        params: { ...outboundScanRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<OutboundScanResponse>(
            error,
            error.error.code,
            "PositionBasedReports Service: Outbound Scan Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getManifestReport(
    manifestRequest: ManifestRequest,
  ): Observable<ManifestResponse> {
    return this.http
      .get<ManifestResponse>(this.baseUrl.concat(""), {
        params: { ...manifestRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ManifestResponse>(
            error,
            error.error.code,
            "PositionBasedReports Service: Manifest Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getEquipmentNumber(
    equipmentNumRequest: EquipmentNumRequest,
  ): Observable<EquipmentNumResponse> {
    return this.http
      .get<EquipmentNumResponse>(this.baseUrl.concat(""), {
        params: { ...equipmentNumRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<EquipmentNumResponse>(
            error,
            error.error.code,
            "PositionBasedReports Service: Equipment Number",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getUldExtractReport(
    uldExtractRequest: UldExtractRequest,
  ): Observable<UldExtractResponse> {
    return this.http
      .get<UldExtractResponse>(this.baseUrl.concat(""), {
        params: { ...uldExtractRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<UldExtractResponse>(
            error,
            error.error.code,
            "PositionBasedReports Service: Uld extract Report",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
