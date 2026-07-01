import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  InboundScanRequest,
  InboundScanResponse,
} from 'src/app/core/models/inbound/inbound-scan';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class InboundScanService {
  private readonly _http = inject(HttpClient);
  private readonly _errorHandler = inject(ErrorhandleService);

  readonly baseUrl = environment.apiUrl.concat('');

  /**
   * add Inbound Scan
   * @return {*}  {Observable<InboundScanResponse>}
   * @memberof InboundScanService
   */
  addInboundScan(
    inboundScanRequest: InboundScanRequest,
  ): Observable<InboundScanResponse> {
    return this._http
      .post<InboundScanResponse>(this.baseUrl.concat(''), inboundScanRequest)
      .pipe(
        take(1),
        catchError((error) => {
          return this._errorHandler.handleError<InboundScanResponse>(
            error,
            error.error.code,
            'InboundScanService: add InboundScan',
            BANNER_TYPE.API_400_ERROR,
            {} as InboundScanResponse,
          );
        }),
      );
  }
}
