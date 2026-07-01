import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { InboundExtractRequest } from '@models/reports/reports.model';
import {
  mockHttpErrorResponse,
  mockInboundExtract,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { InboundReportsService } from './inbound-reports.service';

describe('InboundReportsService', () => {
  let service: InboundReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        InboundReportsService,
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
    service = TestBed.inject(InboundReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(InboundReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getInboundExtractReport', () => {
    const inboundExtractRequest: InboundExtractRequest = {
      sortCode: 'All',
      sortDate: '07-17-2024',
    };
    it('should get Inbound Extract Report', () => {
      service
        .getInboundExtractReport(inboundExtractRequest)
        .subscribe((event) => {
          expect(event.response.inboundExtract).toEqual(mockInboundExtract);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}Inbound-Extract-Report?sortCode=${inboundExtractRequest.sortCode}&sortDate=${inboundExtractRequest.sortDate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          inboundExtract: mockInboundExtract,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Inbound-Extract-Report?sortCode=${inboundExtractRequest.sortCode}&sortDate=${inboundExtractRequest.sortDate}`;
      service.getInboundExtractReport(inboundExtractRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'InboundReports Service: Inbound Extract Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getWareHouseScanReport', () => {
    //TODO: FIX
    // it('should get WareHouse Scan Report', () => {
    //   service
    //     .getWareHouseScanReport(warehouseScanRequest)
    //     .subscribe((event) => {
    //       expect(event.response.whseScans).toEqual(mockWarehouseScan);
    //     });
    //   const request = httpMock.expectOne(
    //     `${service.baseUrl}Warehouse-Scan-Report?sortCode=${warehouseScanRequest.sortCode}&sortDate=${warehouseScanRequest.sortDate}`,
    //   );
    //   expect(request.request.method).toBe('GET');
    //   request.flush({
    //     response: {
    //       warehouseScan: mockWarehouseScan,
    //     },
    //   });
    //   httpMock.verify();
    //   expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    //   expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    // });
    // it('should call error handler with correct info if an error is thrown', () => {
    //   const url = `${service.baseUrl}Warehouse-Scan-Report?sortCode=${warehouseScanRequest.sortCode}&sortDate=${warehouseScanRequest.sortDate}`;
    //   service.getWareHouseScanReport(warehouseScanRequest).subscribe(() => {
    //     expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    //     expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
    //       mockHttpErrorResponse(url),
    //       'InboundReports Service: Warehouse Scan Report',
    //     );
    //   });
    //   httpMock
    //     .expectOne(url)
    //     .flush('test', { status: 400, statusText: 'Bad Request' });
    //   httpMock.verify();
    //   expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    // });
  });
});
