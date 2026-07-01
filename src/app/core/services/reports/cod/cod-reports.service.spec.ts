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
import { MOCK_GROUP_COD_EXTRACT } from 'src/app/components/reports/report-popups/groups/cods/group-cod-extract/group-cod-extract.constants';
import {
  MOCK_RECONCILE_REPORTS,
  MOCK_RECONCILE_ROUTES,
} from 'src/app/components/reports/report-popups/groups/cods/reconcile-report/reconcile-report.constants';
import { GroupCodExtractRequest } from 'src/app/core/models/reports/group-cod-extract.model';
import { CODCollectedReportResponse } from 'src/app/core/models/reports/reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { CodsReportsService } from './cod-reports.service';

export const mockCODCollectedReport: CODCollectedReportResponse = {
  response: {
    location: 'PECHT',
    turninDate: '2023-11-17',
    CODCollectedCleared: [
      {
        driver: 'TESTA',
        customer: 'SCHEDTEST1',
        city: 'CHARLOTTETOWN',
        expected: '30.0',
        comments: 'TEST',
        date: '09-22-2023',
        trackno: '1Z1271220209224786',
        'ca/ch/cc': 'CASH',
        'd/p': 'P',
        turnedin: '100.0',
      },
    ],
    TotalExpectedCOD: '30.0',
    TotalTurnedInCOD: '100.0',
  },
};
export const mockCODOutForDeliveryReport = {
  response: {
    CODOutForDelivery: [
      {
        date: '2023-07-11',
        driver: 'ITROAPPM',
        trackno: '1Z0337YY7521963031',
        customer: 'VIA MILANO',
        city: 'ROMA',
        amt: '250.00',
      },
      {
        date: '2023-07-11',
        driver: 'ITROAPPM',
        trackno: '1Z1271220304031750',
        customer: 'ICOD',
        city: 'ROMA',
        amt: '610.00',
      },
    ],
    location: 'ITROA',
    date: '2023-07-11',
  },
};
describe('CodsReportsService', () => {
  let service: CodsReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        CodsReportsService,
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
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(CodsReportsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getReconcileRoutes', () => {
    it('should get reconcile routes list', () => {
      service.getReconcileRoutes('Test').subscribe((event) => {
        expect(event.response.CODReconcileRoutes).toEqual(
          MOCK_RECONCILE_ROUTES,
        );
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}COD-reconcile-report/routes?locationCode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { CODReconcileRoutes: MOCK_RECONCILE_ROUTES },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }COD-reconcile-report/routes?locationCode=${'Test'}`;
      service.getReconcileRoutes('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get COD Reconcile Routes',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getCODReconcileReport', () => {
    it('should get reconcile reports', () => {
      const req = {
        fromDate: '2023-10-10',
        toDate: '2023-11-07',
        locationCode: 'Test',
        route: '001',
      };
      service.getCODReconcileReport(req).subscribe((event) => {
        expect(event.response).toEqual(MOCK_RECONCILE_REPORTS);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}COD-reconcile-report?fromDate=${req.fromDate}&toDate=${req.toDate}&locationCode=${req.locationCode}&route=${req.route}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_RECONCILE_REPORTS,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const req = {
        fromDate: '2023-10-10',
        toDate: '2023-11-07',
        locationCode: 'Test',
        route: '001',
      };
      const url = `${service.baseUrl}COD-reconcile-report?fromDate=${req.fromDate}&toDate=${req.toDate}&locationCode=${req.locationCode}&route=${req.route}`;
      service.getCODReconcileReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get COD Reconcile Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getGroupCODExtractReport', () => {
    it('should get group COD extract reports', () => {
      const req: GroupCodExtractRequest = {
        groupcode: 'TEST',
        turnedindate: '11-14-2023',
      };
      service.getGroupCODExtractReport(req).subscribe((event) => {
        expect(event.response).toEqual(MOCK_GROUP_COD_EXTRACT);
      });

      const request = httpMock.expectOne(
        `${service.baseUrl}group-COD-extract-report?groupcode=${req.groupcode}&turnedindate=${req.turnedindate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_GROUP_COD_EXTRACT,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const req: GroupCodExtractRequest = {
        groupcode: 'TEST',
        turnedindate: '11-14-2023',
      };
      const url = `${service.baseUrl}group-COD-extract-report?groupcode=${req.groupcode}&turnedindate=${req.turnedindate}`;
      service.getGroupCODExtractReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Group COD Extract Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getCODCollectedReport', () => {
    const req = {
      fromdate: '2023-10-10',
      todate: '2023-11-07',
      locationcode: 'Test',
    };
    it('should get COD Collected reports', () => {
      service.getCODCollectedReport(req).subscribe((event) => {
        expect(event.response).toEqual(mockCODCollectedReport.response);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}COD-collected-cleared-report?fromdate=${req.fromdate}&todate=${req.todate}&locationcode=${req.locationcode}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockCODCollectedReport.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}COD-collected-cleared-report?fromdate=${req.fromdate}&todate=${req.todate}&locationcode=${req.locationcode}`;
      service.getCODCollectedReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get COD Collected Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getCODOutForDeliveryReport', () => {
    const req = {
      date: '2023-11-07',
      locationCode: 'Test',
    };
    it('should get CODOutForDelivery reports', () => {
      service.getCODOutForDeliveryReport(req).subscribe((event) => {
        expect(event.response).toEqual(mockCODOutForDeliveryReport.response);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}CODoutfordelivery-report?date=${req.date}&locationCode=${req.locationCode}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockCODOutForDeliveryReport.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}CODoutfordelivery-report?date=${req.date}&locationCode=${req.locationCode}`;
      service.getCODOutForDeliveryReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get COD OutForDelivery Report',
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
