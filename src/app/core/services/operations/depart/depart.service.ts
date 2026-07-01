import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  DepartLoadRequest,
  DepartLoadResponse,
  DepartLoadsResponse,
  DepartManualLoadRequest,
  DepartManualLoadResponse,
} from '../../../models/arrive-depart/depart.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class DepartService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   *get depart loads
   * @return {*}  {Observable<DepartLoadsResponse>}
   * @memberof ArriveService
   */
  getDepartLoads(): Observable<DepartLoadsResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<DepartLoadsResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<DepartLoadsResponse>(
          error,
          error.error.code,
          'Depart Service: get depart loads',
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
  /**
   *depart manual loads
   * @return {*}  {Observable<DepartManualLoadResponse>}
   * @memberof ArriveService
   */
  departManualLoads(
    departManualLoadRequest: DepartManualLoadRequest,
  ): Observable<DepartManualLoadResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<DepartManualLoadResponse>(
        this.baseUrl.concat(''),
        departManualLoadRequest,
      )
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<DepartManualLoadResponse>(
            error,
            error.error.code,
            'Depart Service: get depart loads',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *depart loads
   * @return {*}  {Observable<DepartManualLoadResponse>}
   * @memberof ArriveService
   */
  departLoads(
    departLoadRequest: DepartLoadRequest,
  ): Observable<DepartLoadResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<DepartLoadResponse>(this.baseUrl.concat(''), departLoadRequest)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<DepartLoadResponse>(
            error,
            error.error.code,
            'Depart Service: update depart load',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
