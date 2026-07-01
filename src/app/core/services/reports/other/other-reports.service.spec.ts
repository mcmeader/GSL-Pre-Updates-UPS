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
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { OtherReportsService } from './other-reports.service';

export const mockRetailActivityReport = {
  retailActivity: [
    {
      trackNo: 'test track number',
      event: 'TEST event',
      time: '2023-11-03',
      receivedBy: 'TEST user',
    },
  ],
  location: 'NHLEE',
  date: '2023-11-11',
};

export const mockAgedStatusReport = {
  agedRetailStatus: [
    {
      returnToUps: '***',
      trackno: '1Z1801790300207565',
      event: 'UPS DRIVER DELIVERY',
      time: '06-21-2023 10:35',
    },
  ],
  location: 'NHLEE',
};

export const mockNonBarCodeReport = {
  nonUpsBarcode: [
    {
      loop: 'OM9',
      trackNo: 'UPSOMN0017392',
      dateTime: '7/26/2023  11:56:00 AM',
      type: 'B',
    },
  ],
};

export const mockAgedPackageRoutes = {
  agedPkgRoutes: [
    {
      route: 'PPM',
    },
    {
      route: '001',
    },
  ],
};

export const mockAgedPackageStatusReport = {
  response: {
    agedPackageStatus: [
      {
        city: 'AUSTIN',
        code: 'NI1ADL',
        customer: 'HARSHA SRI',
        date: '2023-10-26',
        dropOffDate: '2023-11-09',
        loop: '001',
        street: 'SAN ANTONIO ST',
        trackNo: '1Z1144YY2411142754',
      },
    ],
    location: 'HEERENVEEN',
    loop: 'all',
    printed: 'Fri Dec 01 13:51',
  },
};

export const mockPackageNotFoundReport = {
  packageNotFound: [
    {
      date: '10/5/2023',
      trackingnumber: '1Z1271220201196358',
      scancode: 'PNF',
      customername: 'TUNDRA USER',
      streetname: 'WREN',
      city: 'STRATFORD',
      loop: 'QA3',
    },
  ],
};

describe('OtherReportsService', () => {
  let service: OtherReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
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

  describe('getRetailActivityReport', () => {
    const retailActivityRequest = {
      date: '2023-11-11',
      locationCode: 'NHLEE',
    };
    it('should get Retail Activity reports', () => {
      service
        .getRetailActivityReport(retailActivityRequest)
        .subscribe((event) => {
          expect(event.response).toEqual(mockRetailActivityReport);
        });

      const request = httpMock.expectOne(
        `${service.baseUrl}retail-activity-report?date=2023-11-11&locationCode=NHLEE`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockRetailActivityReport,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}retail-activity-report?date=2023-11-11&locationCode=NHLEE`;

      service.getRetailActivityReport(retailActivityRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Retail Activity Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getAgedRetailStatusReport', () => {
    const agedRetailStatusRequest = {
      locationCode: 'NHLEE',
      locale: 'en',
    };
    it('should get Retail Activity reports', () => {
      service
        .getAgedRetailStatusReport(agedRetailStatusRequest)
        .subscribe((event) => {
          expect(event.response).toEqual(mockAgedStatusReport);
        });

      const request = httpMock.expectOne(
        `${service.baseUrl}aged-retail-status-report?locationCode=NHLEE&locale=en`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockAgedStatusReport,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}aged-retail-status-report?locationCode=NHLEE&locale=en`;

      service
        .getAgedRetailStatusReport(agedRetailStatusRequest)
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
            'Other Report Service: Get Aged Retail Status Report',
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getNonBarcodeReport', () => {
    const nonUpsBarCodeRequest = {
      locationCode: 'NHLEE',
      date: '2023-11-11',
    };
    it('should get NonBarcode reports', () => {
      service.getNonBarcodeReport(nonUpsBarCodeRequest).subscribe((event) => {
        expect(event.response).toEqual(mockNonBarCodeReport);
      });

      const request = httpMock.expectOne(
        `${service.baseUrl}non-UPS-barcode-extract-report?locationCode=NHLEE&date=${nonUpsBarCodeRequest.date}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockNonBarCodeReport,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}non-UPS-barcode-extract-report?locationCode=NHLEE&date=${nonUpsBarCodeRequest.date}`;

      service.getNonBarcodeReport(nonUpsBarCodeRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Non barcode Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getAgedPackageRoutes', () => {
    it('should get AgedPackage routes list', () => {
      service
        .getAgedPackageRoutes({ locationcode: 'Test' })
        .subscribe((event) => {
          expect(event.response).toEqual(mockAgedPackageRoutes);
        });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }aged-package-status-report/routes?locationcode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockAgedPackageRoutes,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }aged-package-status-report/routes?locationcode=${'Test'}`;
      service.getAgedPackageRoutes({ locationcode: 'Test' }).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Aged package Routes',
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

  describe('getAgedPackageReport', () => {
    const agedPackageStatusRequest = {
      locationcode: 'NHLEE',
      loop: 'Test',
    };
    it('should get agedPackageStatus reports', () => {
      service
        .getAgedPackageReport(agedPackageStatusRequest)
        .subscribe((event) => {
          expect(event.response).toEqual(mockAgedPackageStatusReport.response);
        });

      const request = httpMock.expectOne(
        `${service.baseUrl}aged-package-status-report?locationcode=NHLEE&loop=${agedPackageStatusRequest.loop}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockAgedPackageStatusReport.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}aged-package-status-report?locationcode=NHLEE&loop=${agedPackageStatusRequest.loop}`;

      service.getAgedPackageReport(agedPackageStatusRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Aged package status Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getPackageNotFoundReport', () => {
    const packageRequest = {
      locationcode: 'NHLEE',
    };
    it('should get package not found reports', () => {
      service.getPackageNotFoundReport(packageRequest).subscribe((event) => {
        expect(event.response).toEqual(mockPackageNotFoundReport);
      });

      const request = httpMock.expectOne(
        `${service.baseUrl}Package-Not-Found-report?locationcode=NHLEE`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockPackageNotFoundReport,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Package-Not-Found-report?locationcode=NHLEE`;

      service.getPackageNotFoundReport(packageRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get package not found Report',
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
