import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  DepartLoadRequest,
  DepartLoadsResponse,
  DepartManualLoadRequest,
  DepartManualLoadResponse,
} from "@models/arrive-depart/depart.model";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class DepartService {
  private readonly http = inject(HttpClient);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");

  getDepartLoads(): Observable<DepartLoadsResponse> {
    return this.http.get<DepartLoadsResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<DepartLoadsResponse>(
          error,
          error.error.code,
          "Depart Service: get depart loads",
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
    );
  }
  departManualLoads(
    departManualLoadRequest: DepartManualLoadRequest,
  ): Observable<DepartManualLoadResponse> {
    return this.http
      .post<DepartManualLoadResponse>(
        this.baseUrl.concat(""),
        departManualLoadRequest,
      )
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<DepartManualLoadResponse>(
            error,
            error.error.code,
            "Depart Service: get depart loads",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  departLoads(
    departLoadRequest: DepartLoadRequest,
  ): Observable<DepartLoadsResponse> {
    return this.http
      .post<DepartLoadsResponse>(this.baseUrl.concat(""), departLoadRequest)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<DepartLoadsResponse>(
            error,
            error.error.code,
            "Depart Service: update depart load",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }
}
