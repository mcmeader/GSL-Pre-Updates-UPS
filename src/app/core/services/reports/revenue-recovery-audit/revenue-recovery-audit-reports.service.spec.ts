import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import type { RevenueRecoveryAuditRequest } from '@models/reports/reports.model';
import {
  mockHttpErrorResponse,
  mockRevenueRecoveryAudit,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { RevenueRecoveryAuditReportsService } from './revenue-recovery-audit-reports.service';

describe('RevenueRecoveryAuditReportsService', () => {
  let service: RevenueRecoveryAuditReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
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
