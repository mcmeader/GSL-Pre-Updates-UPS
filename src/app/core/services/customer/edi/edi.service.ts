import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  EditReprocessEDIResponse,
  GetEdiResponse,
  ReprocessEDI,
} from '../../../models/customer/edi.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class EdiService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);

  readonly baseUrl = `${environment.apiUrl}/reprocessEDI`;

  /**
   * Fetches EDI records from the server.
   * @returns An Observable of GetEdiResponse containing the EDI records.
   */
  getEDIs(): Observable<GetEdiResponse> {
    this._commonUtils.updateLoadingModal(true);

    return this._http.get<GetEdiResponse>(`${this.baseUrl}/getEDIs`).pipe(
      take(1),
      catchError((error) =>
        this._errorHandler.handleError<GetEdiResponse>(
          error,
          error.code,
          'EDI Service: Get EDIs',
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
      finalize(() => {
        this._commonUtils.updateLoadingModal(false);
      }),
    );
  }

  editEDI(request: ReprocessEDI): Observable<EditReprocessEDIResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<EditReprocessEDIResponse>(this.baseUrl.concat(''), request)
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<EditReprocessEDIResponse>(
            error,
            error.error.code,
            'EDI Service: Edit EDIs',
            BANNER_TYPE.API_400_ERROR,
            {} as EditReprocessEDIResponse,
          ),
        ),
        finalize(() => {
          this._commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
