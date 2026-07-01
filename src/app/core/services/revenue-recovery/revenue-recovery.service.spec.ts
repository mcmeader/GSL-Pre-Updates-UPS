import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { RevenueRecoveryRequest } from '@models/revenue-recovery/revenue-recovery';
import { mockHttpErrorResponse } from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type { MockedObject } from 'vitest';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';
import { RevenueRecoveryService } from './revenue-recovery.service';

describe('RevenueRecoveryService', () => {
  let service: RevenueRecoveryService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        RevenueRecoveryService,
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
    service = TestBed.inject(RevenueRecoveryService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(RevenueRecoveryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getRevenueRecovery', () => {
    const revenueRecoveryRequest: RevenueRecoveryRequest =
      {} as RevenueRecoveryRequest;
    it('should Revenue Recovery ', () => {
      service
        .getRevenueRecovery(revenueRecoveryRequest, 1)
        .subscribe((event) => {
          expect(event.code).toEqual(200);
        });
      const request = httpMock.expectOne(`${service.baseUrl}/?audit=1`);
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/?audit=1`;
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('revenueRecoveryFileUpload', () => {
    const revenueRecoveryRequest: RevenueRecoveryRequest =
      {} as RevenueRecoveryRequest;
    it('should call revenue Recovery FileUpload ', () => {
      service
        .revenueRecoveryFileUpload(revenueRecoveryRequest, 1)
        .subscribe((event) => {
          expect(event.code).toEqual(200);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/file-upload?audit=1`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/file-upload?audit=1`;
      service
        .revenueRecoveryFileUpload(revenueRecoveryRequest, 1)
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            mockHttpErrorResponse(url),
            400,
            'Revenue Recovery Service: Revenue Recovery File upload',
            BANNER_TYPE.API_400_ERROR,
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('#getIntercepts', () => {
    // it('should return expected intercepts (HttpClient called once)', () => {
    //   const url = `${service.interceptBaseUrl}/intercept/get-intercepts`;
    //   const expectedResponse: InterceptSummaryResponse = {
    //     code: 200,
    //     status: 'Success',
    //     deviceStatus: 'Active',
    //     response: {
    //       intercepts: MOCK_TABLE_CONSTS,
    //     },
    //   };

    //   service.getIntercepts().subscribe((response) => {
    //     expect(response).toEqual(expectedResponse);
    //   });

    //   const req = httpMock.expectOne(url);
    //   expect(req.request.method).toBe('GET');
    //   req.flush(expectedResponse);

    //   expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    //   expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    // });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.interceptBaseUrl}/intercept/get-intercepts`;
      service.getIntercepts().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'RevenueRecovery Service: Get Intercepts',
          BANNER_TYPE.TABLE_DATA_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getCountryLimits', () => {
    it('should get Country Limits ', () => {
      service.getCountryLimits().subscribe((event) => {
        expect(event.code).toEqual(200);
      });
      const request = httpMock.expectOne(`${service.baseUrl}/country-limits/`);
      expect(request.request.method).toBe('GET');
      request.flush({
        code: 200,
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/country-limits/`;
      service.getCountryLimits().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Revenue Recovery Service: get Country Limits',
          BANNER_TYPE.API_400_ERROR,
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
