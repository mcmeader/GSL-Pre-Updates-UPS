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
import {
  HandoverReferenceNums,
  HandoverScan,
} from 'src/app/core/models/reports/exceptions-reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { ExceptionsReportsService } from './exceptions-reports.service';

const mockHandoverScan: HandoverScan[] = [
  {
    trackingNumber: '1Z1271220312349189',
    referenceNumber: 'TEST123',
    routeId: '001',
    scanTime: new Date('20/11/2023 15:26'),
  },
];

const mockHandoverScanRef: HandoverReferenceNums[] = [
  {
    referenceNumber: 'TEST123',
  },
];

export const mockBuildingScanExportRoutes = {
  response: {
    excepProcRoutes: [
      {
        route: 'PPM',
      },
      {
        route: '001',
      },
    ],
  },
};
export const mockBuildingScanExportReport = {
  response: {
    buildingScanExport: [
      {
        locationcode: 'TRVNM',
        loop: '001',
        scancode: 'MF  02',
        tracknum: '1ZXY84806841094545',
        scantime: '7/17/2023 9:43',
        futuredate: '7/26/2023',
      },
    ],
  },
};

export const mockExcepProcRoutes = {
  response: {
    excepProcRoutes: [
      {
        route: 'PPM',
      },
      {
        route: '001',
      },
    ],
  },
};

export const mockExceptionProcessingReport = {
  response: {
    exceptionReport: [
      {
        locationId: '66881082',
        routeId: '001',
        userId: '20230711-141805-OHCOL-SWG5ZTR-BuildingScanTemplate-UPLOAD',
        trackingNumber: '1Z1144YY0320688956',
        scantime: '7/11/2023 6:00',
        reason: 'MISSED DEST',
        status: '',
        resolution: '',
      },
    ],
  },
};
describe('ExceptionsReportsService', () => {
  let service: ExceptionsReportsService;

  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        ExceptionsReportsService,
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
    service = TestBed.inject(ExceptionsReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ExceptionsReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getHandoverReferenceNumbers', () => {
    it('should get handover reference numbers', () => {
      service
        .getHandoverReferenceNumbers('IDOODO', '2023-11-20')
        .subscribe((event) => {
          expect(event.response.handoverScanRefNumbers).toEqual(
            mockHandoverScanRef,
          );
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}handover-scan-report/reference-numbers?locationCode=IDOODO&date=2023-11-20`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          handoverScanRefNumbers: mockHandoverScanRef,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}handover-scan-report/reference-numbers?locationCode=IDOODO&date=2023-11-20`;

      service
        .getHandoverReferenceNumbers('IDOODO', '2023-11-20')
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
            'Exceptions Report Service: Get Handover Reference Numbers Service',
            BANNER_TYPE.REPORTS_REFERENCE_NUMBER_ERROR,
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getHandoverReport', () => {
    it('should get Handover Report', () => {
      service
        .getHandoverReports('IDOODO', '2023-11-20', 'test')
        .subscribe((event) => {
          expect(event.response.handoverScan).toEqual(mockHandoverScan);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}handover-scan-report?locationCode=IDOODO&date=2023-11-20&referenceNumber=test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          handoverScan: mockHandoverScan,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}handover-scan-report?locationCode=IDOODO&date=2023-11-20&referenceNumber=test`;

      service
        .getHandoverReports('IDOODO', '2023-11-20', 'test')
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
            'Exceptions Report Service: Get Handover Reports Service',
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getBuildingScanExportRoutes', () => {
    const routeRequest = {
      locationcode: 'Test',
    };
    it('should get BuildingScanExport Routes list', () => {
      service.getBuildingScanExportRoutes(routeRequest).subscribe((event) => {
        expect(event.response).toEqual(mockBuildingScanExportRoutes.response);
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }building-scan-export-report/routes?locationcode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockBuildingScanExportRoutes.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }building-scan-export-report/routes?locationcode=${'Test'}`;
      service.getBuildingScanExportRoutes(routeRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Report Service: Get BuildingScanExport Routes',
          BANNER_TYPE.ROUTES_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getBuildingScanExportReport', () => {
    const reportRequest = {
      locationcode: 'Test',
      date: '2023-11-07',
      loop: '001',
    };
    it('should get BuildingScanExport Report', () => {
      service.getBuildingScanExportReport(reportRequest).subscribe((event) => {
        expect(event.response).toEqual(mockBuildingScanExportReport.response);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}building-scan-export-report?locationcode=${reportRequest.locationcode}&date=${reportRequest.date}&loop=${reportRequest.loop}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockBuildingScanExportReport.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}building-scan-export-report?locationcode=${reportRequest.locationcode}&date=${reportRequest.date}&loop=${reportRequest.loop}`;
      service.getBuildingScanExportReport(reportRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Report Service: Get BuildingScanExport report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getExceptionProcessingRoutes', () => {
    const routeRequest = {
      locationcode: 'Test',
    };
    it('should get ExceptionProcessing Routes list', () => {
      service.getExceptionProcessingRoutes(routeRequest).subscribe((event) => {
        expect(event.response).toEqual(mockExcepProcRoutes.response);
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }exception-processing-report/routes?locationcode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockExcepProcRoutes.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }exception-processing-report/routes?locationcode=${'Test'}`;
      service.getExceptionProcessingRoutes(routeRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Report Service: Get ExceptionProcessing Routes',
          BANNER_TYPE.ROUTES_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getExceptionProcessingReport', () => {
    const reportRequest = {
      locationcode: 'Test',
      date: '2023-11-07',
      route: '001',
    };
    it('should get ExceptionProcessing Report', () => {
      service.getExceptionProcessingReport(reportRequest).subscribe((event) => {
        expect(event.response).toEqual(mockExceptionProcessingReport.response);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}exception-processing-report?locationcode=${reportRequest.locationcode}&date=${reportRequest.date}&route=${reportRequest.route}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockExceptionProcessingReport.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}exception-processing-report?locationcode=${reportRequest.locationcode}&date=${reportRequest.date}&route=${reportRequest.route}`;
      service.getExceptionProcessingReport(reportRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Report Service: Get ExceptionProcessing report',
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
