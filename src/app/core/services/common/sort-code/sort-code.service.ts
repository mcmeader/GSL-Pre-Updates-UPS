import { HttpClient } from "@angular/common/http";
import { inject, Injectable, signal } from "@angular/core";
import type { SortCodeResponse } from "@models/sort-code.model";
import type { IOption } from "@shared/form/form-select/form-select.model";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { CommonUtils } from "../../../utils/common/common.utils";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class SortCodeService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat(
    "/position-based-operation/clear-security-scan",
  );
  readonly sortCodeOption = signal<IOption[]>([]);

  getSortCodes(): Observable<SortCodeResponse> {
    return this._http.get<SortCodeResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this._errorHandler.handleError<SortCodeResponse>(
          error,
          error.error.code,
          "ClearSecurityScreening Service: Sort codes",
          BANNER_TYPE.SORT_CODES_ERROR,
        ),
      ),
    );
  }
}
