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
import {
  LocationError,
  LocationErrorReportRequest,
} from 'src/app/core/models/reports/error-reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { ErrorReportsService } from './error-reports.service';

export const mockLocationError: LocationError[] = [
  {
    timeStamp: new Date('2023/12/01 07:05:00 AM'),
    location: 'SESTO6',
    loop: '001',
    errorMessage: 'trackNum.value.invalid',
    deviceName: 'LBS',
    trackNo: '1Z0024X803999429',
    scanCode: 'MY',
  },
  {
    timeStamp: new Date('2023/12/01 07:05:00 AM'),
    location: 'SESTO6',
    loop: '001',
    errorMessage: 'trackNum.value.invalid',
    deviceName: 'LBS',
    trackNo: '1Z0024X803998958',
    scanCode: 'MY',
  },
  {
    timeStamp: new Date('2023/12/01 03:08:00 AM'),
    location: 'SESTO6',
    loop: '001',
    errorMessage: 'stop.fd.time.future',
    deviceName: 'LBS',
    trackNo: '1Z53769F6842102988',
    scanCode: '2Q',
  },
];

export const mockGroupError = [
  {
    timeStamp: new Date('7/16/2023  8:00:00 PM'),
    location: 'IESLI',
    loop: 'TLE',
    errorMessage: 'stop.fd.bcdn.invalid',
    deviceName: '1',
    trackNo: '1ZW210946698723749',
    scanCode: '5R',
  },
];
describe('ErrorReportsService', () => {
  let service: ErrorReportsService;

  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        ErrorReportsService,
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
    service = TestBed.inject(ErrorReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ErrorReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getLocationErrorReport', () => {
    it('should get Location Error Report', () => {
      const locationRequest: LocationErrorReportRequest = {
        locationCode: 'IDOODO',
        fromDate: '',
        toDate: '',
      };
      service.getLocationErrorReport(locationRequest).subscribe((event) => {
        expect(event.response.locationError).toEqual(mockLocationError);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}location-error-report?locationCode=IDOODO&fromDate=&toDate=`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          locationError: mockLocationError,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}location-error-report?locationCode=IDOODO&fromDate=&toDate=`;
      const locationRequest: LocationErrorReportRequest = {
        locationCode: 'IDOODO',
        fromDate: '',
        toDate: '',
      };
      service.getLocationErrorReport(locationRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Location Error Report',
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
