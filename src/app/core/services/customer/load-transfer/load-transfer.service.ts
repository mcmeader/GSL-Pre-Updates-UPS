import { HttpClient, HttpParams } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  LoadTransferRequest,
  LoadTransferResponse,
  ProcessLoadTransferResponse,
} from "@models/customer/load-transfer.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take, tap } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class LoadTransferService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl.concat(
    "/customer/transfer-load",
  );

  getLoads(request: {
    sortCode: string;
    selectedDate: string;
  }): Observable<LoadTransferResponse> {
    const params = new HttpParams()
      .set("sortCode", request.sortCode)
      .set("selectedDate", request.selectedDate);

    return this._http
      .get<LoadTransferResponse>(this.baseUrl.concat(""), { params })
      .pipe(
        take(1),
        tap((val) => {
          if (val.response.loads.length === 0) {
            this._commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
          }
        }),
        catchError((error) =>
          this._errorHandler.handleError<LoadTransferResponse>(
            error,
            error.error.code,
            "Load Transfer Service: Get Loads",
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
      );
  }

  processLoads(
    request: LoadTransferRequest,
  ): Observable<ProcessLoadTransferResponse> {
    return this._http
      .post<ProcessLoadTransferResponse>(this.baseUrl.concat(""), request)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<ProcessLoadTransferResponse>(
            error,
            error.error.code,
            "Load Transfer Service: Process Load",
            BANNER_TYPE.API_400_ERROR,
            {} as ProcessLoadTransferResponse,
          ),
        ),
      );
  }
}
