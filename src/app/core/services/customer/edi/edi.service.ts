import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  EditReprocessEDIResponse,
  GetEdiResponse,
  ReprocessEDI,
} from "@models/customer/edi.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, finalize, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class EdiService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = `${environment.apiUrl}/reprocessEDI`;

  editEDI(request: ReprocessEDI): Observable<EditReprocessEDIResponse> {
    return this._http
      .post<EditReprocessEDIResponse>(this.baseUrl.concat(""), request)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<EditReprocessEDIResponse>(
            error,
            error.error.code,
            "EDI Service: Edit EDIs",
            BANNER_TYPE.API_400_ERROR,
            {} as EditReprocessEDIResponse,
          ),
        ),
      );
  }

  getEDIs(): Observable<GetEdiResponse> {
    return this._http.get<GetEdiResponse>(`${this.baseUrl}/getEDIs`).pipe(
      take(1),
      catchError((error) =>
        this._errorHandler.handleError<GetEdiResponse>(
          error,
          error.code,
          "EDI Service: Get EDIs",
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
      finalize(() => {}),
    );
  }
}
