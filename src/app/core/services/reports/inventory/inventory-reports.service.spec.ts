import { TestBed } from '@angular/core/testing';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { of } from 'rxjs';
import {
  mockGroupInventoryReport,
  mockHttpErrorResponse,
  mockLocationInventoryReport,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { InventoryReportsService } from './inventory-reports.service';

describe('InventoryReportsService', () => {
  let service: InventoryReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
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
      service.getLocationInventoryReport().subscribe((event) => {
        expect(event.response.locationInventory).toEqual(
          mockLocationInventoryReport,
        );
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}location-inventory-report`,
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
      const url = `${service.baseUrl}location-inventory-report`;
      service.getLocationInventoryReport().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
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
      service.getGroupInventoryReport().subscribe((event) => {
        expect(event.response.groupInventory).toEqual(mockGroupInventoryReport);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}group-inventory-report`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          groupInventory: mockGroupInventoryReport,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}group-inventory-report`;
      service.getGroupInventoryReport().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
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
