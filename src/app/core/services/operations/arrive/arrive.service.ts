import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type {
  ArriveDepartUldTypeResponse,
  ArriveLoad,
  ArriveLoadResponse,
  ArriveManualLoadResponse,
  ArriveResponse,
  CreateArriveLoadRequest,
} from "@models/arrive-depart/arrive.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { catchError, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class ArriveService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");
  arriveManualLoads(
    createArriveLoadRequest: CreateArriveLoadRequest,
  ): Observable<ArriveManualLoadResponse> {
    return this.http
      .post<ArriveManualLoadResponse>(
        this.baseUrl.concat(""),
        createArriveLoadRequest,
      )
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ArriveManualLoadResponse>(
            error,
            error.error.code,
            "Arrive Service: post arrive manual loads",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  arriveLoads(arriveLoadRequest: ArriveLoad): Observable<ArriveLoadResponse> {
    return this.http
      .post<ArriveLoadResponse>(this.baseUrl.concat(""), arriveLoadRequest)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ArriveLoadResponse>(
            error,
            error.error.code,
            "Arrive Service: arrive loads",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getArriveDepartUldType(): Observable<ArriveDepartUldTypeResponse> {
    return this.http
      .get<ArriveDepartUldTypeResponse>(this.baseUrl.concat(""))
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ArriveDepartUldTypeResponse>(
            error,
            error.error.code,
            "Arrive Service: arrive depart uldTypes",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  getArriveLoads(): Observable<ArriveResponse> {
    return this.http.get<ArriveResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<ArriveResponse>(
          error,
          error.error.code,
          "Arrive Service: get arriveable loads",
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
    );
  }
}
