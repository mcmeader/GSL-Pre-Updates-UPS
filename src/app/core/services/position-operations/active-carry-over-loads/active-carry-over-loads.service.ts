import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type {
  ActiveCarryOverLoadsResponse,
  CloseActiveCarryOverLoadsRequest,
  CloseActiveCarryOverLoadsResponse,
} from '@models/position-operations/carry-over-loads.model';
import type {
  GleLoadsRequest,
  GleLoadsResponse,
  UpdateGleLoadRequest,
  UpdateGleLoadResponse,
} from '@models/position-operations/outbound-scan-gle.model';
import type { Observable } from 'rxjs';
import { catchError, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class ActiveCarryOverLoadsService {
  private readonly _http = inject(HttpClient);
  private readonly _errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = `${environment.apiUrl}/carryoverload`;

  getActiveLoads(): Observable<ActiveCarryOverLoadsResponse> {
    return this._http
      .get<ActiveCarryOverLoadsResponse>(`${this.baseUrl}/get-active-loads`)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<ActiveCarryOverLoadsResponse>(
            error,
            error.error.code,
            'Active Carry Over Load Service: Get Loads',
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
      );
  }

  closeActiveLoad(
    request: CloseActiveCarryOverLoadsRequest,
  ): Observable<CloseActiveCarryOverLoadsResponse> {
    return this._http
      .post<CloseActiveCarryOverLoadsResponse>(`${this.baseUrl}/close`, request)
      .pipe(
        take(1),
        catchError((error) => {
          return this._errorHandler.handleError<CloseActiveCarryOverLoadsResponse>(
            error,
            error.error.code,
            'Active Carry Over Load Service: Close Load',
            BANNER_TYPE.API_400_ERROR,
            {} as CloseActiveCarryOverLoadsResponse,
          );
        }),
      );
  }

  getGleLoads(request: GleLoadsRequest): Observable<GleLoadsResponse> {
    const params = new HttpParams({ fromObject: { ...request } });

    return this._http
      .get<GleLoadsResponse>(`${this.baseUrl}/get-gle-loads`, { params })
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<GleLoadsResponse>(
            error,
            error.error.code,
            'Active Carry Over Load Service: Get GLE Load',
            BANNER_TYPE.API_400_ERROR,
            {} as GleLoadsResponse,
          ),
        ),
      );
  }

  updateGleLoad(
    request: UpdateGleLoadRequest,
  ): Observable<UpdateGleLoadResponse> {
    return this._http
      .post<UpdateGleLoadResponse>(`${this.baseUrl}/update`, request)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<UpdateGleLoadResponse>(
            error,
            error.error.code,
            'Active Carry Over Load Service: Update Load',
            BANNER_TYPE.API_400_ERROR,
            {} as UpdateGleLoadResponse,
          ),
        ),
      );
  }
}
