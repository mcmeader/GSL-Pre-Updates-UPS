import { HttpClient, HttpParams } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, finalize, Observable, take, tap } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  LoadTransferRequest,
  LoadTransferResponse,
  ProcessLoadTransferResponse,
} from 'src/app/core/models/customer/load-transfer.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class LoadTransferService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);

  readonly baseUrl = environment.apiUrl.concat('');

  /**
   * Fetches the active load transfers.
   *
   * This method sends a GET request to the server to retrieve the active load transfers.
   * If an error occurs, it is handled by the ErrorhandleService.
   *
   * @returns {Observable<LoadTransferResponse>} An observable containing the load transfer response.
   */
  getLoads(request: {
    sortCode: string;
    selectedDate: string;
  }): Observable<LoadTransferResponse> {
    this._commonUtils.updateLoadingModal(true);
    const params = new HttpParams()
      .set('sortCode', request.sortCode)
      .set('selectedDate', request.selectedDate);

    return this._http
      .get<LoadTransferResponse>(this.baseUrl.concat(''), { params })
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
            'Load Transfer Service: Get Loads',
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
        finalize(() => {
          this._commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   * Processes the load transfer request.
   *
   * This method sends a POST request to the server to process the load transfer.
   * If an error occurs, it is handled by the ErrorhandleService and a custom error banner is displayed.
   *
   * @param {LoadTransferRequest} request - The load transfer request payload.
   * @returns {Observable<LoadTransferResponse>} An observable containing the load transfer response.
   */
  processLoads(
    request: LoadTransferRequest,
  ): Observable<ProcessLoadTransferResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<ProcessLoadTransferResponse>(this.baseUrl.concat(''), request)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<ProcessLoadTransferResponse>(
            error,
            error.error.code,
            'Load Transfer Service: Process Load',
            BANNER_TYPE.API_400_ERROR,
            {} as ProcessLoadTransferResponse,
          ),
        ),
        finalize(() => {
          this._commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
