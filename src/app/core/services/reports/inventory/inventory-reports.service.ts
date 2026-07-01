import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  GroupInventoryReport,
  LocationInventoryReport,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class InventoryReportsService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   *Get a inventory report
   *
   * @return {*}  {Observable<LocationInventoryReport>}
   * @memberof InventoryReportsService
   */
  getLocationInventoryReport(): Observable<LocationInventoryReport> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<LocationInventoryReport>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<LocationInventoryReport>(
          error,
          error.error.code,
          'InventoryReports Service: Get location inventory report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   *Get a group inventory report
   *
   * @return {*}  {Observable<GroupInventoryReport>}
   * @memberof InventoryReportsService
   */
  getGroupInventoryReport(): Observable<GroupInventoryReport> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<GroupInventoryReport>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GroupInventoryReport>(
          error,
          error.error.code,
          'InventoryReports Service: Get group inventory report',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
}
