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
import { MOCK_PACKAGE_HISTORY_EVENTS } from 'src/app/components/package/package-tracking-popup/package-history/package-history.constants';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';
import { DataService } from './data.service';

describe('DataService', () => {
  let service: DataService;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DataService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['updateLoadingModal']),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });
    service = TestBed.inject(DataService);
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getPackageDetailsById', () => {
    it('should get package details by id', () => {
      service.getPackageDetailsById('123456', 'NHLEE').subscribe((event) => {
        expect(event.response.packageInquiry).toEqual([]);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}package-inquiry?locationCode=NHLEE&trackingNumber=123456`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { packageInquiry: [] },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(1);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}package-inquiry?locationCode=NHLEE&trackingNumber=123456`;
      service.getPackageDetailsById('123456', 'NHLEE').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Data Service: Get Package Inquiry',
          BANNER_TYPE.PACKAGE_DETAILS_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
    });
  });

  describe('getPackageHistory', () => {
    it('should get package history', () => {
      service.getPackageHistory('123456', 'NHLEE').subscribe((event) => {
        expect(event.response.packageHistoryEvents).toEqual([
          MOCK_PACKAGE_HISTORY_EVENTS,
        ]);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}package-history?locationCode=NHLEE&trackingNumber=123456`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { packageHistoryEvents: [MOCK_PACKAGE_HISTORY_EVENTS] },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(1);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}package-history?locationCode=NHLEE&trackingNumber=123456`;
      service.getPackageHistory('123456', 'NHLEE').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Data Service: Get Package History',
          BANNER_TYPE.PACKAGE_HISTORY_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
    });
  });
});
