import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type {
  ClearCommodityRequest,
  ClearSecurityRequest,
} from '@models/position-operations/clear-security-screening.model';
import {
  mockHttpErrorResponse,
  mockMethods,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type { MockedObject } from 'vitest';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { ClearSecurityScreeningService } from './clear-security-screening.service';

describe('ClearSecurityScreeningService', () => {
  let service: ClearSecurityScreeningService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        ClearSecurityScreeningService,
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
    service = TestBed.inject(ClearSecurityScreeningService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ClearSecurityScreeningService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getSecurityScreeningMethods', () => {
    it('should get security screening methods', () => {
      service.getSecurityScreeningMethods().subscribe((event) => {
        expect(event.response.methods).toEqual(mockMethods);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/screening-methods/security-screening`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          methods: mockMethods,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/screening-methods/security-screening`;
      service.getSecurityScreeningMethods().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'ClearSecurityScreening Service: Security Screening Method',
          BANNER_TYPE.CLEAR_SEC_SCREENING,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getCommodityVerification', () => {
    it('should get Commodity Verification', () => {
      service.getCommodityVerification().subscribe((event) => {
        expect(event.response.methods).toEqual(mockMethods);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/screening-methods/commodity-verification`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          methods: mockMethods,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/screening-methods/commodity-verification`;
      service.getCommodityVerification().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'ClearSecurityScreening Service: Commodity Verification',
          BANNER_TYPE.CLEAR_SEC_SCREENING,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('submitClearSecurity', () => {
    const clearSecurityRequest: ClearSecurityRequest = {
      sortDate: '2024-01-20',
      sortCode: '1234',
      screeningType: '1234',
      screeningMethod: 'test',
      screenerName: 'test',
      trackingNumber: '1234',
      secondaryScreening: true,
    };
    it('should submit clear security', () => {
      service.submitClearSecurity(clearSecurityRequest).subscribe((event) => {
        expect(event.status).toEqual('OK');
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/submit-clear-security-screening`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/submit-clear-security-screening`;
      service.submitClearSecurity(clearSecurityRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'ClearSecurityScreening Service: Submit clear security',
          BANNER_TYPE.API_400_ERROR,
          {},
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('submitClearSecurity', () => {
    const clearCommodityRequest: ClearCommodityRequest = {
      sortDate: '2024-01-20',
      sortCode: '1234',
      screeningType: '1234',
      screeningMethod: 'test',
      screenerName: 'test',
      trackingNumber: '1234',
      secondaryScreening: true,
    };
    it('should submit clear security', () => {
      service.submitClearCommodity(clearCommodityRequest).subscribe((event) => {
        expect(event.status).toEqual('OK');
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/submit-clear-commodity-verification`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/submit-clear-commodity-verification`;
      service.submitClearCommodity(clearCommodityRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'ClearSecurityScreening Service: Submit clear commodity verification',
          BANNER_TYPE.API_400_ERROR,
          {},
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
