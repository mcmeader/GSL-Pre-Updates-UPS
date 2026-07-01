import {
  HttpErrorResponse,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { MOCK_INTERCEPT_SUMMARY } from 'src/app/components/exceptions/intercepts/intercepts.constants';
import { ExceptionsBuildingScanBody } from '../../models/exceptions/exceptions-building-scan.model';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';
import { ExceptionsService } from './exceptions.service';

describe('ExceptionsService', () => {
  let service: ExceptionsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        ExceptionsService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'updateBannerType',
            'lockUpdateLoadingModal',
          ]),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ExceptionsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getInterceptSummary', () => {
    it('should get all intercept summaries for the given information', () => {
      service
        .getInterceptSummary('test', 'test', 'test', 'test', 'test', 'test')
        .subscribe((event) => {
          expect(event.response.interceptsummary).toEqual(
            MOCK_INTERCEPT_SUMMARY,
          );
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}interceptsummary?locationCode=test&type=test&reason=test&dateFrom=test&dateTo=test&status=test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { interceptsummary: MOCK_INTERCEPT_SUMMARY } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}interceptsummary?locationCode=test&type=test&reason=test&dateFrom=test&dateTo=test&status=test`;
      service
        .getInterceptSummary('test', 'test', 'test', 'test', 'test', 'test')
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            new HttpErrorResponse({
              error: 'test',
              url: url,
              status: 400,
              statusText: 'Bad Request',
            }),
            400,
            'Exceptions Service: Get Intercept Summary',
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

  describe('createBuildingScan', () => {
    it('should create new building scan exception with passed in data', () => {
      const mockSummary = {
        scanType: 'test',
        loop: '123',
        loadDate: new Date(),
        futureDate: new Date(),
        detail: 'test',
        trackingNumber: ['test'],
      };

      service.createBuildingScan(mockSummary).subscribe((event) => {
        expect(event).toEqual({} as ExceptionsBuildingScanBody);
      });
      const request = httpMock.expectOne(`${service.baseUrl}buildingscan`);
      expect(request.request.method).toBe('POST');
      request.flush({} as ExceptionsBuildingScanBody);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}buildingscan`;
      const mockSummary = {
        scanType: 'test',
        loop: '123',
        loadDate: new Date(),
        futureDate: new Date(),
        detail: 'test',
        trackingNumber: ['test'],
      };

      service.createBuildingScan(mockSummary).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Service: Building Scan Exceptions',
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

  describe('printShippingLabel', () => {
    it('should get shipping labels with passed in sticker id', () => {
      service.printShippingLabel('test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}printshippinglabel`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}printshippinglabel`;
      service.printShippingLabel('test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Service: Print Shipping label',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getRecentScans', () => {
    it('should get recent scans', () => {
      service.getRecentScans('test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}buildingscan/recentscans`,
      );
      expect(request.request.method).toBe('GET');
      expect(request.request.headers.get('location')).toBe('test');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}buildingscan/recentscans`;
      service.getRecentScans('test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Service: Get Recent Scans',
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
});
