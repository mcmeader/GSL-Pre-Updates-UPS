import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import type {
  CrossReferenceRequest,
  CrossReferenceResponse,
} from "@models/inbound/cross-reference";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class CrossReferenceService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);

  private readonly baseUrl = environment.apiUrl;

  crossReference(
    crossReferenceRequest: CrossReferenceRequest,
  ): Observable<CrossReferenceResponse> {
    return this._http
      .post<CrossReferenceResponse>(
        this.baseUrl.concat(""),
        crossReferenceRequest,
      )
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<CrossReferenceResponse>(
            error,
            error.error.code,
            "CrossReferenceService: Cross Reference",
            BANNER_TYPE.API_400_ERROR,
            {} as CrossReferenceResponse,
          ),
        ),
      );
  }
}
