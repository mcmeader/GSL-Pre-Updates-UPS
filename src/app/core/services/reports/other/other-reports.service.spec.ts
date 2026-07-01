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
  heavygoodsForecast,
  mockExceptionScans,
  mockHttpErrorResponse,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  ExceptionScanRequest,
  HeavyGoodsForecastRequest,
} from '../../../models/reports/reports.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { OtherReportsService } from './other-reports.service';

describe('OtherReportsService', () => {
  let service: OtherReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        OtherReportsService,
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
    service = TestBed.inject(OtherReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(OtherReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getExceptionScansReport', () => {
    const exceptionScanRequest: ExceptionScanRequest = {
      sortCode: 'All',
      sortDate: '07-17-2024',
    };
    it('should get Exception Scans Report', () => {
      service
        .getExceptionScansReport(exceptionScanRequest)
        .subscribe((event) => {
          expect(event.response.exceptionScans).toEqual(mockExceptionScans);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}Exception-Scans-Report?sortCode=${exceptionScanRequest.sortCode}&sortDate=${exceptionScanRequest.sortDate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          exceptionScans: mockExceptionScans,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Exception-Scans-Report?sortCode=${exceptionScanRequest.sortCode}&sortDate=${exceptionScanRequest.sortDate}`;
      service.getExceptionScansReport(exceptionScanRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'OtherReports Service: Exception Scans Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getHeavyGoodsForecastReport', () => {
    const heavyGoodsForecastRequest: HeavyGoodsForecastRequest = {
      fromDate: '07-17-2024',
      toDate: '07-17-2024',
      inboundForecast: 'Date',
    };
    it('should get HeavyGoods Forecast Report', () => {
      service
        .getHeavyGoodsForecastReport(heavyGoodsForecastRequest)
        .subscribe((event) => {
          expect(event.response.heavygoodsForecast).toEqual(heavygoodsForecast);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}Heavygoods-Forecast-Report?fromDate=${heavyGoodsForecastRequest.fromDate}&toDate=${heavyGoodsForecastRequest.toDate}&inboundForecast=${heavyGoodsForecastRequest.inboundForecast}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          heavygoodsForecast: heavygoodsForecast,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Heavygoods-Forecast-Report?fromDate=${heavyGoodsForecastRequest.fromDate}&toDate=${heavyGoodsForecastRequest.toDate}&inboundForecast=${heavyGoodsForecastRequest.inboundForecast}`;
      service
        .getHeavyGoodsForecastReport(heavyGoodsForecastRequest)
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            mockHttpErrorResponse(url),
            400,
            'OtherReports Service: HeavyGoodsForecast Report',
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
