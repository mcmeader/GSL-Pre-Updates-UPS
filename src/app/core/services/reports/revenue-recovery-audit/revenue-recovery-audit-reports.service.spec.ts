import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { of } from 'rxjs';
import {
  mockHttpErrorResponse,
  mockRevenueRecoveryAudit,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RevenueRecoveryAuditRequest } from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { RevenueRecoveryAuditReportsService } from './revenue-recovery-audit-reports.service';

describe('RevenueRecoveryAuditReportsService', () => {
  let service: RevenueRecoveryAuditReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        RevenueRecoveryAuditReportsService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'updateBannerType',
          ]),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(RevenueRecoveryAuditReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(RevenueRecoveryAuditReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getOutboundScanReport', () => {
    const revenueRecoveryAuditRequest: RevenueRecoveryAuditRequest = {
      sortCode: 'All',
      sortDate: '07-17-2024',
    };

    it('should get Outbound Scan Report', () => {
      service
        .getRevenueRecoveryAuditReport(revenueRecoveryAuditRequest)
        .subscribe((event) => {
          expect(event.response.revenueRecoveryAudit).toEqual(
            mockRevenueRecoveryAudit,
          );
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}Revenue-Recovery-Audit-Report?sortCode=${revenueRecoveryAuditRequest.sortCode}&sortDate=${revenueRecoveryAuditRequest.sortDate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          revenueRecoveryAudit: mockRevenueRecoveryAudit,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Revenue-Recovery-Audit-Report?sortCode=${revenueRecoveryAuditRequest.sortCode}&sortDate=${revenueRecoveryAuditRequest.sortDate}`;
      service
        .getRevenueRecoveryAuditReport(revenueRecoveryAuditRequest)
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            mockHttpErrorResponse(url),
            400,
            'RevenueRecoveryAuditReports Service: Revenue Recovery Audit Report',
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
});
