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
import { GroupInventory } from 'src/app/core/models/reports/reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { InventoryReportsService } from './inventory-reports.service';

export const mockLocationInventoryReport = [
  {
    app: 'GPD',
    location: 'DEBIN',
    name: 'DEBIN',
    countryCode: 'DE',
    slic: '9543',
    region: '16',
    district: '10',
    model: 'TC26',
    os: '11',
    serialNumber: '20227523023813',
    currentVersion: '1.0',
    lastCommunicate: '2023-07-13 11:51:54.667',
    gprs: 'FALSE',
  },
];
export const mockGroupInventoryReport: GroupInventory[] = [
  {
    app: 'TPD',
    location: 'RSBEL',
    name: 'RSBEL',
    countryCode: 'RS',
    slic: '2985',
    region: '16',
    district: '09',
    model: 'SYMBOL MC3000C50B',
    os: '5.0.1400',
    serialNumber: '05168520103738',
    currentVersion: '1.0',
    staged: '4.2.0',
    lastUpdate: '2012-09-11T09:11:33.213+00:00',
    lastCommunicate: '',
    bluetooth: '',
    simIccid: '',
    gprs: 0,
  },
];
describe('InventoryReportsService', () => {
  let service: InventoryReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        InventoryReportsService,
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
    service = TestBed.inject(InventoryReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(InventoryReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getLocationInventoryReport', () => {
    it('should get Location Inventory Report', () => {
      service.getLocationInventoryReport('Test').subscribe((event) => {
        expect(event.response.locationInventory).toEqual(
          mockLocationInventoryReport,
        );
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}location-inventory-report?locationCode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          locationInventory: mockLocationInventoryReport,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }location-inventory-report?locationCode=${'Test'}`;
      service.getLocationInventoryReport('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'InventoryReports Service: Get location inventory report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getGroupInventoryReport', () => {
    it('should get Group Inventory Report', () => {
      service.getGroupInventoryReport('Test').subscribe((event) => {
        expect(event.response.inventory).toEqual(mockGroupInventoryReport);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}group-inventory-report?groupCode=${'Test'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          inventory: mockGroupInventoryReport,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }group-inventory-report?groupCode=${'Test'}`;
      service.getGroupInventoryReport('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'InventoryReports Service: Get group inventory report',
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
