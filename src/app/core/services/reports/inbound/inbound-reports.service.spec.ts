import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import {
  mockHttpErrorResponse,
  mockInboundExtract,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { InboundExtractRequest } from 'src/app/core/models/reports/reports.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { InboundReportsService } from './inbound-reports.service';

describe('InboundReportsService', () => {
  let service: InboundReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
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
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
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
