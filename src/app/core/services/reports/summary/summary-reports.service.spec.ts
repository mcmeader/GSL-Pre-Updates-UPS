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
import { GroupSummaryReport } from 'src/app/core/models/reports/reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { SummaryReportsService } from './summary-reports.service';

export const mockLocationSummaryResponse = {
  summary: [
    {
      loop: '001',
      driver: 'LBS',
      totalStops: 19,
      totalPkgs: 665,
      deliveryStopsNET: 19,
      deliveryPkgsNET: 18,
      pickupStopsNET: 0,
      pickupPkgsNET: 0,
      missedPickup: 0,
      missedDelStop: 0,
      missedDelPkgs: 0,
      sendAgainCOD: 0,
      sendAgainPaid: 0,
      netCOD: 0,
      offload: 0,
      open: 0,
      other: 0,
    },
    {
      loop: '001',
      driver: 'LBS',
      totalStops: 566,
      totalPkgs: 665,
      deliveryStopsNET: 566,
      deliveryPkgsNET: 590,
      pickupStopsNET: 0,
      pickupPkgsNET: 0,
      missedPickup: 0,
      missedDelStop: 0,
      missedDelPkgs: 0,
      sendAgainCOD: 0,
      sendAgainPaid: 26,
      netCOD: 0,
      offload: 49,
      open: 0,
      other: 0,
    },
  ],
  locationName: 'TEST SWEEDEN',
  locationCode: 'SESTO6',
  date: '2023-07-17',
  totalStops: 585,
  totalPkgs: 683,
  totalDeliveryStopsNET: 585,
  totalDeliveryPkgsNET: 608,
  totalPickupStopsNET: 0,
  totalPickupPkgsNET: 0,
  totalMissedPickup: 0,
  totalMissedDelStop: 0,
  totalMissedDelPkgs: 0,
  totalSendAgainCOD: 0,
  totalSendAgainPaid: 26,
  totalNetCOD: 0,
  totalOffload: 49,
  totalOpen: 0,
  totalOther: 0,
};

export const mockGroupSummaryResponse: GroupSummaryReport = {
  response: {
    groupSummary: [
      {
        location: 'DEBIN',
        name: 'DEBIN',
        totalStops: 4,
        totalPkgs: 4,
        deliveryStopsNet: 2,
        deliveryPkgsNet: 2,
        pickupStopsNet: 2,
        pickupPkgsNet: 2,
        missedPickup: 0,
        missedDelStop: 0,
        missedDelPkgs: 0,
        sendAgainCod: 0,
        sendAgainPaid: 0,
        netCod: 2,
        offload: 0,
        open: 0,
        other: 0,
      },
    ],
    groupName: 'IDO ODO Testing',
    groupCode: 'IDOODO',
    date: '2023-07-03',
    totalStops: 4,
    totalPkgs: 6,
    totalDeliveryStopsNet: 2,
    totalDeliveryPkgsNet: 2,
    totalPickupStopsNet: 2,
    totalPickupPkgsNet: 2,
    totalSendAgainCod: 0,
    totalNetCod: 2,
    totalMissedDelPkgs: 0,
    totalMissedDelStop: 0,
    totalMissedPickup: 0,
    totalOffload: 0,
    totalOpen: 0,
    totalOther: 0,
    totalSendAgainPaid: 0,
  },
};

describe('SummaryReportsService', () => {
  let service: SummaryReportsService;

  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        SummaryReportsService,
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
    service = TestBed.inject(SummaryReportsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getLocationSummaryReport', () => {
    const locationSummaryRequest = {
      completeddate: '2023-11-11',
      locationcode: 'NHLEE',
    };
    it('should get Location summary reports', () => {
      service
        .getLocationSummaryReport(locationSummaryRequest)
        .subscribe((event) => {
          expect(event.response).toEqual(mockLocationSummaryResponse);
        });

      const request = httpMock.expectOne(
        `${service.baseUrl}location-summary-report?completeddate=2023-11-11&locationcode=NHLEE`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockLocationSummaryResponse,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}location-summary-report?completeddate=2023-11-11&locationcode=NHLEE`;

      service.getLocationSummaryReport(locationSummaryRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Summary Report Service: Get Location summary Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getGroupSummaryReport', () => {
    const groupSummaryRequest = {
      groupCode: 'Test',
      date: '2023-11-11',
    };
    it('should get Group summary reports', () => {
      service.getGroupSummaryReport(groupSummaryRequest).subscribe((event) => {
        expect(event.response).toEqual(mockGroupSummaryResponse.response);
      });

      const request = httpMock.expectOne(
        `${service.baseUrl}group-summary-report?groupCode=Test&date=2023-11-11`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: mockGroupSummaryResponse.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}group-summary-report?groupCode=Test&date=2023-11-11`;

      service.getGroupSummaryReport(groupSummaryRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Summary Report Service: Get Group summary Report',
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
