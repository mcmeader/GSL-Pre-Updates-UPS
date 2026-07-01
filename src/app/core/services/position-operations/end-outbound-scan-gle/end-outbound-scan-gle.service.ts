import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import type {
  CloseMovementsResponse,
  Movements,
  MovementsResponse,
} from "@models/position-operations/end-outbound-scan-gle";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class EndOutboundScanGleService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");

  getStoppableMovements(): Observable<MovementsResponse> {
    return this._http.get<MovementsResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this._errorHandler.handleError<MovementsResponse>(
          error,
          error.error.code,
          "EndOutboundScanGle Service: Movements",
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
    );
  }

  closeMovement(
    movementRequest: Movements,
  ): Observable<CloseMovementsResponse> {
    return this._http
      .post<CloseMovementsResponse>(this.baseUrl.concat(""), movementRequest)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<CloseMovementsResponse>(
            error,
            error.error.code,
            "EndOutboundScanGle Service: Close Movement",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
