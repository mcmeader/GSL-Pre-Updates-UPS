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
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { IdoReportsService } from './ido-reports.service';

export const mockLocationForecastReportResponse = {
  locationForecastvsActual: [
    {
      routeId: '22A',
      driver: 'SYED',
      forecastedDelStops: '1',
      actualDelStops: '1',
      delStopsFrcstvsStopsDel: '100%',
      forecastedDelPkgs: '1',
      actualDelPkgs: '1',
      delPkgsFrcstvsPkgsActual: '100%',
      totalNumofPkgsDelNotFrcst: '0',
      percentofFrcstPkgsNotFound: '100%',
      TotalPercentofPkgsDelNotFrcst: '0%',
      NumofFrcstPkgsNotFound: '1',
    },
  ],
  siteCode: 'DEBIN',
  siteName: 'DEBIN',
  date: '2024-01-03',
  totalforecastedDelStops: '1',
  totalactualDelStops: '1',
  totaldelStopsFrcstvsStopsDel: '100%',
  totalforecastedDelPkgs: '1',
  totalactualDelPkgs: '1',
  totaldelPkgsFrcstvsPkgsActual: '100%',
  totalNumofPkgsDelNotFrcst: '0',
  totalPercentofPkgsDelNotFrcst: '0%',
  totalNumofFrcstPkgsNotFound: '1',
  totalpercentofFrcstPkgsNotFound: '100%',
};

export const mockGroupForecastResponse = {
  response: {
    groupForecastvsActual: [
      {
        location: 'DEBIN',
        name: 'DEBIN',
        forecastedDelStops: '3',
        actualDelStops: '11',
        delStopsFrcstvsStopsDel: '367%',
        forecastedDelPkgs: '3',
        actualDelPkgs: '11',
        delPkgsFrcstvsPkgsActual: '367%',
        totalNumofPkgsDelNotFrcst: '8',
        TotalPercentofPkgsDelNotFrcst: '267%',
        NumofFrcstPkgsNotFound: '0',
        percentofFrcstPkgsNotFound: '0%',
      },
    ],
    group: 'IDOODO',
    groupName: 'IDO ODO Testing',
    date: '9/27/2023',
    totalforecastedDelStops: '3',
    totalactualDelStops: '12',
    totaldelStopsFrcstvsStopsDel: '367%',
    totalforecastedDelPkgs: '3',
    totalactualDelPkgs: '12',
    totaldelPkgsFrcstvsPkgsActual: '367%',
    totalNumofPkgsDelNotFrcst: '9',
    totalPercentofPkgsDelNotFrcst: '267%',
    totalNumofFrcstPkgsNotFound: '0',
    totalpercentofFrcstPkgsNotFound: '0%',
  },
};
export const mockLocationEdwSummaryReportResponse = {
  response: {
    locationEDWSummary: [
      {
        routeId: '001',
        driver: 'ILX',
        totalStops: '3',
        totalPkgs: '3',
        numOfTotalStopswithEDW: '0',
        numOfTotalStopsEDWMet: '0',
        percentOfTotalStopsEDWMet: '0%',
        numOfCommittedStopswithEDW: '0',
        numOfCommittedStopsEDWMet: '0',
        percentOfCommittedStopsEDWMet: '0%',
      },
    ],
    siteCode: 'DEBIN',
    siteName: 'DEBIN',
    date: '2023-09-27',
    totaltotalStops: '12',
    totaltotalPkgs: '11',
    totalnumOfTotalStopswithEDW: '2',
    totalnumOfTotalStopsEDWMet: '0',
    totalpercentOfTotalStopsEDWMet: '0%',
    totalnumOfCommittedStopswithEDW: '4',
    totalnumOfCommittedStopsEDWMet: '0',
    totalpercentOfCommittedStopsEDWMet: '0%',
  },
};

export const mockGroupEdwSummaryReportResponse = {
  response: {
    groupEDWSummary: [
      {
        location: 'NLHEE',
        name: 'HEERENVEEN',
        totalStops: '1',
        totalPkgs: '1',
        numOfTotalStopswithEDW: '0',
        numOfTotalStopsEDWMet: '0',
        percentOfTotalStopsEDWMet: '0%',
        numOfCommittedStopswithEDW: '0',
        numOfCommittedStopsEDWMet: '0',
        percentOfCommittedStopsEDWMet: '0%',
      },
    ],
    group: 'IDOODO',
    groupName: 'IDO ODO Testing',
    date: '11-22-2023',
    totalTotalStops: '1',
    totalTotalPkgs: '1',
    totalNumOfTotalStopswithEDW: '0',
    totalNumOfTotalStopsEDWMet: '0',
    totalPercentOfTotalStopsEDWMet: '0%',
    totalNumOfCommittedStopswithEDW: '0',
    totalNumOfCommittedStopsEDWMet: '0',
    totalPercentOfCommittedStopsEDWMet: '0%',
  },
};
describe('IdoReportsService', () => {
  let service: IdoReportsService;

  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        IdoReportsService,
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
    service = TestBed.inject(IdoReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(IdoReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getLocationForecastReport', () => {
    it('should get Location Inventory Report', () => {
      const req = {
        locationCode: 'DEBIN',
        date: '2023-08-22',
      };
      service.getLocationForecastReport(req).subscribe((event) => {
        expect(event.response.locationForecastvsActual).toEqual(
          mockLocationForecastReportResponse.locationForecastvsActual,
        );
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }Location-Forecast-vs-Actual-report?locationCode=${'DEBIN'}&date=${'2023-08-22'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          locationForecastvsActual:
            mockLocationForecastReportResponse.locationForecastvsActual,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }Location-Forecast-vs-Actual-report?locationCode=${'DEBIN'}&date=${'2023-08-22'}`;
      const req = {
        locationCode: 'DEBIN',
        date: '2023-08-22',
      };
      service.getLocationForecastReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'IDOReports Service: Get LocationForecast report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getGroupForecastReport', () => {
    const req = {
      locationcode: 'DEBIN',
      date: '2023-08-22',
    };
    it('should get Location Inventory Report', () => {
      service.getGroupForecastReport(req).subscribe((event) => {
        expect(event.response).toEqual(mockGroupForecastResponse.response);
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }Group-Forecast-vs-Actual-report?locationcode=${'DEBIN'}&date=${'2023-08-22'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockGroupForecastResponse.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }Group-Forecast-vs-Actual-report?locationcode=${'DEBIN'}&date=${'2023-08-22'}`;

      service.getGroupForecastReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'IDOReports Service: Get GroupForecast report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getLocationEdwSummaryReport', () => {
    const req = {
      locationCode: 'DEBIN',
      date: '2023-08-22',
      loop: 'All',
    };
    it('should get Location EDW Summary Report', () => {
      service.getLocationEdwSummaryReport(req).subscribe((event) => {
        expect(event.response).toEqual(
          mockLocationEdwSummaryReportResponse.response,
        );
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }location-EDW-summary?locationCode=${'DEBIN'}&date=${'2023-08-22'}&loop=All`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockLocationEdwSummaryReportResponse.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }location-EDW-summary?locationCode=${'DEBIN'}&date=${'2023-08-22'}&loop=All`;

      service.getLocationEdwSummaryReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'IDOReports Service: Get LocationEdwSummary report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getGroupEdwSummaryReport', () => {
    const req = {
      groupcode: 'DEBIN',
      date: '2023-08-22',
    };
    const locationCode = 'TEST';
    it('should get Group EDW Summary Report', () => {
      service.getGroupEdwSummaryReport(req, locationCode).subscribe((event) => {
        expect(event.response).toEqual(
          mockGroupEdwSummaryReportResponse.response,
        );
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }group-EDW-summary?groupcode=${'DEBIN'}&date=${'2023-08-22'}`,
      );
      expect(request.request.method).toBe('GET');
      expect(request.request.headers.get('locationCode')).toBe(locationCode);

      request.flush({
        response: mockGroupEdwSummaryReportResponse.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }group-EDW-summary?groupcode=${'DEBIN'}&date=${'2023-08-22'}`;

      service.getGroupEdwSummaryReport(req, locationCode).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'IDOReports Service: Get GroupEdwSummary report',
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
