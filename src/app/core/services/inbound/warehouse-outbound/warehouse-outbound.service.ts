import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { FileUploadResponse } from "@models/file-upload-results.model";
import { WarehouseOutboundRequest } from "@models/inbound/warehouse-scan";
import { Observable, catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class WarehouseOutboundService {
  private readonly _http = inject(HttpClient);
  private readonly _errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat("");

  outboundScan(
    warehouseOutboundRequest: WarehouseOutboundRequest,
  ): Observable<FileUploadResponse> {
    return this._http
      .post<FileUploadResponse>(
        this.baseUrl.concat(""),
        warehouseOutboundRequest,
      )
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<FileUploadResponse>(
            error,
            error.error.code,
            "WarehouseOutbound Service: outbound scan",
            BANNER_TYPE.API_400_ERROR,
            {} as FileUploadResponse,
          ),
        ),
      );
  }
}
