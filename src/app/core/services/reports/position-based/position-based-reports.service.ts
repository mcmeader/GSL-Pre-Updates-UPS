import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import {
  EquipmentNumRequest,
  EquipmentNumResponse,
  ManifestRequest,
  ManifestResponse,
  OutboundExtractRequest,
  OutboundExtractResponse,
  OutboundScanRequest,
  OutboundScanResponse,
  UldExtractRequest,
  UldExtractResponse,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class PositionBasedReportsService {
  readonly baseUrl = environment.apiUrl.concat('');
  constructor(
    private http: HttpClient,
    private commonUtils: CommonUtils,
    private errorHandler: ErrorhandleService,
  ) {}

  /**
   *Get Outbound Extract report
   * @return {*}  {Observable<OutboundExtractResponse>}
   * @memberof PositionBasedReportsService
   */
  getOutboundExtractReport(
    outboundExtractRequest: OutboundExtractRequest,
  ): Observable<OutboundExtractResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<OutboundExtractResponse>(this.baseUrl.concat(''), {
        params: { ...outboundExtractRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<OutboundExtractResponse>(
            error,
            error.error.code,
            'PositionBasedReports Service: Outbound Extract Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
  /**
   *Get Outbound scan report
   * @return {*}  {Observable<OutboundScanResponse>}
   * @memberof PositionBasedReportsService
   */
  getOutboundScanReport(
    outboundScanRequest: OutboundScanRequest,
  ): Observable<OutboundScanResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<OutboundScanResponse>(this.baseUrl.concat(''), {
        params: { ...outboundScanRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<OutboundScanResponse>(
            error,
            error.error.code,
            'PositionBasedReports Service: Outbound Scan Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *Get Manifest report
   * @return {*}  {Observable<OutboundScanResponse>}
   * @memberof PositionBasedReportsService
   */
  getManifestReport(
    manifestRequest: ManifestRequest,
  ): Observable<ManifestResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<ManifestResponse>(this.baseUrl.concat(''), {
        params: { ...manifestRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ManifestResponse>(
            error,
            error.error.code,
            'PositionBasedReports Service: Manifest Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *Get Equipment report
   * @return {*}  {Observable<EquipmentNumResponse>}
   * @memberof PositionBasedReportsService
   */
  getEquipmentNumber(
    equipmentNumRequest: EquipmentNumRequest,
  ): Observable<EquipmentNumResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<EquipmentNumResponse>(this.baseUrl.concat(''), {
        params: { ...equipmentNumRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<EquipmentNumResponse>(
            error,
            error.error.code,
            'PositionBasedReports Service: Equipment Number',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *Get Uld Extract report
   * @return {*}  {Observable<UldExtractResponse>}
   * @memberof PositionBasedReportsService
   */
  getUldExtractReport(
    uldExtractRequest: UldExtractRequest,
  ): Observable<UldExtractResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<UldExtractResponse>(this.baseUrl.concat(''), {
        params: { ...uldExtractRequest },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<UldExtractResponse>(
            error,
            error.error.code,
            'PositionBasedReports Service: Uld extract Report',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }
}
