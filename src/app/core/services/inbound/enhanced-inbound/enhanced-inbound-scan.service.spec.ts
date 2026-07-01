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
import type {
  CompleteFlexTestRequest,
  EnhancedInboundScanRequest,
} from '@models/inbound/enhanced-inbound-scan';
import { POPUP_OPTIONS } from '@models/inbound/enhanced-inbound-scan';
import {
  MOCK_ENHANCED_INBOUND_SCAN_RESPONSE,
  mockHttpErrorResponse,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { EnhancedInboundScanService } from './enhanced-inbound-scan.service';

describe('EnhancedInboundScanService', () => {
  let service: EnhancedInboundScanService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        EnhancedInboundScanService,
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
    service = TestBed.inject(EnhancedInboundScanService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(EnhancedInboundScanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('addEnhancedInboundScan', () => {
    const enhancedInboundScanRequest: EnhancedInboundScanRequest = {
      request: [
        {
          sortDate: '2024-01-20',
          sortCode: '1234',
          trackingNumber: '1Z7ETB6V2995084941',
        },
      ],
    };
    it('should add Enhanced InboundScan', () => {
      service
        .addEnhancedInboundScan(enhancedInboundScanRequest)
        .subscribe((event) => {
          expect(event).toEqual(MOCK_ENHANCED_INBOUND_SCAN_RESPONSE);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/enhanced-inbound-scan/add`,
      );
      expect(request.request.method).toBe('POST');
      request.flush(MOCK_ENHANCED_INBOUND_SCAN_RESPONSE);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/enhanced-inbound-scan/add`;
      service
        .addEnhancedInboundScan(enhancedInboundScanRequest)
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            mockHttpErrorResponse(url),
            400,
            'EnhancedInboundScan Service: add Enhanced InboundScan',
            BANNER_TYPE.TABLE_DATA_ERROR,
            {},
          );
        });
      httpMock.expectOne(url).flush('test', {
        status: 400,
        statusText: 'Bad Request',
        error: { error: { code: 400 } },
      } as any);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('completeTask', () => {
    const completeTaskRequest = {} as CompleteFlexTestRequest;
    it('should complete Task', () => {
      service.completeTask(completeTaskRequest).subscribe((event) => {
        expect(event.status).toBe(POPUP_OPTIONS.CONFIRM);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/enhanced-inbound-scan/complete-task`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        message: 'Success',
        status: POPUP_OPTIONS.CONFIRM,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/enhanced-inbound-scan/complete-task`;
      service.completeTask(completeTaskRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EnhancedInboundScan Service: CompleteTask',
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

  describe('completeFlexTest', () => {
    const completeTaskRequest = {} as CompleteFlexTestRequest;
    it('should complete Flex Test', () => {
      service.completeFlexTest(completeTaskRequest).subscribe((event) => {
        expect(event.status).toBe(POPUP_OPTIONS.CONFIRM);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/enhanced-inbound-scan/complete-flex-test`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        message: 'Success',
        status: POPUP_OPTIONS.CONFIRM,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/enhanced-inbound-scan/complete-flex-test`;
      service.completeFlexTest(completeTaskRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EnhancedInboundScan Service: Complete flex test',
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

  describe('newTrackingNumber', () => {
    const completeTaskRequest = {} as CompleteFlexTestRequest;
    it('should new TrackingNumber', () => {
      service.newTrackingNumber(completeTaskRequest).subscribe((event) => {
        expect(event.status).toBe(POPUP_OPTIONS.CONFIRM);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/enhanced-inbound-scan/complete-task/new-tracking-number`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        message: 'Success',
        status: POPUP_OPTIONS.CONFIRM,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/enhanced-inbound-scan/complete-task/new-tracking-number`;
      service.newTrackingNumber(completeTaskRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EnhancedInboundScan Service: New TrackingNumber',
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
