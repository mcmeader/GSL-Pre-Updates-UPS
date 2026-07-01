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
import { OnRoadOperationsService } from './on-road-operations.service';

export const mockDeliveryManifestRoutes = [
  {
    route: '001',
  },
  {
    route: 'PPM',
  },
];

export const mockDeliveryManifestReport = {
  deliveryManifest: [
    {
      stop: '7',
      location: 'CHARLOTTETOWN',
      routeId: 'TRA',
      userId: 'VCHILUKA',
      planDate: '01/03/2024',
      customer: 'DELTESTNEW',
      streetAddress: '  HIGHLAND AV',
      city: 'CHARLOTTETOWN',
      prov: 'PE',
      postal: 'A1B2C3',
      density: 'R',
      trackno: '1Z1271220398045300',
      shipper: '127122',
      amtDue: '',
      amtCol: '',
      scancode: 'DR',
      drLocation: 'Shed',
      infoNotice: '',
      sigClarify: '',
      dup: '0',
      completed: '01/03/2024 17:00:26',
      edwStart: '00:00:00',
      edwEnd: '00:00:00',
      edwCommit: 'No',
      edwMet: 'No',
    },
  ],
  delStops: 1,
  delPkgs: 1,
  otherPkgs: 0,
  openStops: 0,
  misDelStops: 0,
  misDelPkgs: 0,
  sendAgainCod: 0,
  sendAgainPaid: 0,
  netCod: 0,
  offLoad: 0,
  fromDate: '2023-10-10',
  toDate: '2023-11-07',
  percentageEdwMet: '0%',
  location: 'CODEN',
  route: 'ALL',
  user: 'CW00000420',
};

export const mockDriverLoadRoutes = [
  {
    route: 'PPM',
  },
];

export const mockDriverLoadReport = {
  driverLoads: [
    {
      routeId: 'PPM',
      trackingNumber: '1Z1801790111525123',
      scanTime: '29-JUN-23 06.23.02.061000000 PM',
      vehicleDetails: 'TEST123',
      forecasted: 'N',
      scanned: 'Y',
    },
    {
      routeId: '001',
      trackingNumber: '1Z1801790111525143',
      scanTime: '29-JUN-23 06.19.48.193000000 PM',
      vehicleDetails: 'TEST1234',
      forecasted: 'Y',
      scanned: 'Y',
    },
  ],
};

export const mockLoadDiscrepancy = {
  loadDiscrepancy: [
    {
      loop: 'PPM',
      trackno: '1Z1Z18010311085239',
      loadDate: '2023-11-04',
      time: '2023-11-05 21:18:14.707',
      driver: 'UPSP543',
    },
  ],
  locationCode: 'PECHT',
  locationName: 'CHARLOTTETOWN',
  loop: 'PPM',
  reportDate: '2023-11-04 to 2023-11-04',
};

export const mockLoadDiscrepancyRoutes = [
  {
    route: 'PPM',
  },
];

export const mockSendAgainRoutes = [
  {
    route: 'PPM',
  },
  {
    route: '001',
  },
];

export const mockSendAgain = {
  sendAgain: [
    {
      date: '2023-06-28',
      trackNo: '1Z2020RR6641464970',
      code: 'NI1',
      customer: '249',
      street: 'OHRENBACH',
      city: 'AUERBACH',
      loop: '22A',
    },
  ],
  driver: 'PPM',
};

export const mockRoutes = [
  {
    route: 'H35',
  },
  {
    route: 'H17',
  },
  {
    route: 'X80',
  },
  {
    route: 'H03',
  },
  {
    route: 'T28',
  },
];

export const mockPickups = [
  {
    stop: 1163180132,
    location: 'DEBIN',
    loop: '001',
    userId: 'ALL',
    planDate: '2023-12-08',
    customer: 'CHICAGO BEARS',
    street: '1920 FOOTBALL DRIVE',
    city: 'CHICAGO',
    prov: 'IL',
    postalcode: '60045',
    trackno: '1Z2210YY5933566699',
    shipper: '2210YY',
    scancode: '05',
    time: '2023-12-08 13:00:59',
    coll: '',
    val: '',
    prn: 'test123',
  },
  {
    stop: 1163180132,
    location: 'DEBIN',
    loop: '001',
    userId: 'ALL',
    planDate: '2023-12-08',
    customer: 'CHICAGO BEARS',
    street: '1920 FOOTBALL DRIVE',
    city: 'CHICAGO',
    prov: 'IL',
    postalcode: '60045',
    trackno: '1Z2210YY5901661921',
    shipper: '2210YY',
    scancode: '05',
    time: '2023-12-08 13:00:59',
    coll: '',
    val: '',
    prn: 'test123',
  },
];

describe('OnRoadOperationsService', () => {
  let service: OnRoadOperationsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        OnRoadOperationsService,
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
    service = TestBed.inject(OnRoadOperationsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getDeliveryManifestRoutes', () => {
    it('should get Delivery Manifest Routes list', () => {
      service.getDeliveryManifestRoutes('Test').subscribe((event) => {
        expect(event.response.deliveryManifestRoutes).toEqual(
          mockDeliveryManifestRoutes,
        );
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }delivery-manifest-report/routes?locationCode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { deliveryManifestRoutes: mockDeliveryManifestRoutes },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }delivery-manifest-report/routes?locationCode=${'Test'}`;
      service.getDeliveryManifestRoutes('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Delivery Manifest Routes',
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

  describe('getDeliveryManifestReport', () => {
    xit('should get Delivery Manifest Routes list', () => {
      const req = {
        fromDate: '2023-10-10',
        toDate: '2023-11-07',
        locationCode: 'Test',
        loop: '001',
      };
      service.getDeliveryManifestReport(req).subscribe((event) => {
        expect(event.response).toEqual({} as any);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}delivery-manifest-report?fromDate=${req.fromDate}&toDate=${req.toDate}&locationCode=${req.locationCode}&loop=${req.loop}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockDeliveryManifestReport,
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
        loop: '001',
      };
      const url = `${service.baseUrl}delivery-manifest-report?fromDate=${req.fromDate}&toDate=${req.toDate}&locationCode=${req.locationCode}&loop=${req.loop}`;
      service.getDeliveryManifestReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Delivery Manifest Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getDriverLoadRoutes', () => {
    it('should get driver load Route list', () => {
      service.getDriverLoadRoutes('Test').subscribe((event) => {
        expect(event.response.dLRoutes).toEqual(mockDriverLoadRoutes);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}driver-load-report/routes?locationCode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { dLRoutes: mockDriverLoadRoutes },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }driver-load-report/routes?locationCode=${'Test'}`;
      service.getDriverLoadRoutes('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Driver Load Routes',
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

  describe('getDriverLoadReport', () => {
    it('should get Driver load Report', () => {
      const req = {
        date: '2023-10-10',
        locationCode: 'Test',
        loop: '001',
      };
      service.getDriverLoadReport(req).subscribe((event) => {
        expect(event.response).toEqual(mockDriverLoadReport);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}driver-load-report?date=${req.date}&locationCode=${req.locationCode}&loop=${req.loop}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockDriverLoadReport,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const req = {
        date: '2023-10-10',
        locationCode: 'Test',
        loop: '001',
      };
      const url = `${service.baseUrl}driver-load-report?date=${req.date}&locationCode=${req.locationCode}&loop=${req.loop}`;
      service.getDriverLoadReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Driver Load Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getLoadDiscrepancyRoutes', () => {
    xit('should get Load Discrepancy Routes list', () => {
      service.getLoadDiscrepancyRoutes('Test').subscribe((event) => {
        expect(event.response.loadDiscrepancyRoutes).toEqual(
          mockDriverLoadRoutes,
        );
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }load-discrepancy-report/routes?locationCode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { loadDiscrepancyRoutes: mockDriverLoadRoutes },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }load-discrepancy-report/routes?locationCode=${'Test'}`;
      service.getLoadDiscrepancyRoutes('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Load Discrepancy Routes',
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

  describe('getLoadDiscrepancyReport', () => {
    xit('should get Load Discrepancy Report', () => {
      const req = {
        fromDate: '2023-10-10',
        locationCode: 'Test',
        loop: '001',
        toDate: '2023-10-10',
      };
      service.getLoadDiscrepancyReport(req).subscribe((event) => {
        expect(event.response).toEqual({} as any);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}load-discrepancy-report?fromDate=${req.fromDate}&locationCode=${req.locationCode}&loop=${req.loop}&toDate=${req.toDate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockLoadDiscrepancy,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const req = {
        fromDate: '2023-10-10',
        locationCode: 'Test',
        loop: '001',
        toDate: '2023-10-10',
      };
      const url = `${service.baseUrl}load-discrepancy-report?fromDate=${req.fromDate}&locationCode=${req.locationCode}&loop=${req.loop}&toDate=${req.toDate}`;
      service.getLoadDiscrepancyReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Load Discrepancy Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getSendAgainRoutes', () => {
    it('should get Send Again Routes list', () => {
      service.getSendAgainRoutes('Test').subscribe((event) => {
        expect(event.response.sendAgainRoutes).toEqual(mockSendAgainRoutes);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}send-again-report/routes?locationcode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { sendAgainRoutes: mockSendAgainRoutes },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }send-again-report/routes?locationcode=${'Test'}`;
      service.getSendAgainRoutes('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Send Again Routes',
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

  describe('getSendAgainReport', () => {
    it('should get Send Again Report', () => {
      const req = {
        locationcode: 'Test',
        loop: '001',
      };
      service.getSendAgainReport(req).subscribe((event) => {
        expect(event.response).toEqual(mockSendAgain);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}send-again-report?locationcode=${req.locationcode}&loop=${req.loop}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockSendAgain,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const req = {
        locationcode: 'Test',
        loop: '001',
      };
      const url = `${service.baseUrl}send-again-report?locationcode=${req.locationcode}&loop=${req.loop}`;
      service.getSendAgainReport(req).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Send Again Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getPickupManifestRoutes', () => {
    it('should get Pickup Manifest Routes', () => {
      service.getPickupManifestRoutes('1').subscribe((event) => {
        expect(event.response).toEqual({ dLRoutes: mockRoutes });
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}pickup-manifest-report/routes?locationCode=1`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: { dLRoutes: mockRoutes },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}pickup-manifest-report/routes?locationCode=1`;
      service.getPickupManifestRoutes('1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Report Service: Get Pickup Manifest Routes',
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

  describe('getPickupManifest', () => {
    const mockResponse = {
      pickupManifests: mockPickups,
      location: 'DEBIN',
      loop: '001',
      userId: 'ALL',
      pickupPackages: '0',
      pickupStops: '0',
      totalCollected: '0',
      user: 'Test',
    };
    it('should get Pickup Manifest Reports', () => {
      service
        .getPickupManifest('1', '2023-11-20', '2023-12-01', '1')
        .subscribe((event) => {
          expect(event.response).toEqual(mockResponse);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}pickup-manifest-report?locationCode=1&loop=1&fromDate=2023-11-20&toDate=2023-12-01`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockResponse,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}pickup-manifest-report?locationCode=1&loop=1&fromDate=2023-11-20&toDate=2023-12-01`;
      service
        .getPickupManifest('1', '2023-11-20', '2023-12-01', '1')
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
            'Report Service: Get Pickup Manifest',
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
