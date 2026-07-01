import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, catchError, finalize, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  CrossReferenceRequest,
  CrossReferenceResponse,
} from '../../../models/inbound/cross-reference';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class CrossReferenceService {
  private readonly _http = inject(HttpClient);
  private readonly _commonUtils = inject(CommonUtils);
  private readonly _errorHandler = inject(ErrorhandleService);

  readonly baseUrl = environment.apiUrl;

  /**
   * Cross Reference
   * @return {*}  {Observable<CrossReferenceResponse>}
   * @memberof CrossReferenceService
   */
  crossReference(
    crossReferenceRequest: CrossReferenceRequest,
  ): Observable<CrossReferenceResponse> {
    this._commonUtils.updateLoadingModal(true);
    return this._http
      .post<CrossReferenceResponse>(
        this.baseUrl.concat(''),
        crossReferenceRequest,
      )
      .pipe(
        take(1),
        catchError((error) =>
          this._errorHandler.handleError<CrossReferenceResponse>(
            error,
            error.error.code,
            'CrossReferenceService: Cross Reference',
            BANNER_TYPE.API_400_ERROR,
            {} as CrossReferenceResponse,
          ),
        ),
        finalize(() => {
          this._commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
