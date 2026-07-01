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
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { mockHttpErrorResponse } from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { WarehouseScanRequest } from '../../../models/inbound/warehouse';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { WarehouseScanService } from './warehouse-scan.service';

describe('WarehouseScanService', () => {
  let service: WarehouseScanService;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        WarehouseScanService,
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
    service = TestBed.inject(WarehouseScanService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(WarehouseScanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('addWarehouseScan', () => {
    const warehouseOutboundRequest: WarehouseScanRequest = {
      warehousescans: {
        locations: ['1WKYISC'],
        sortDate: '2024-01-20',
        sortCode: '1234',
        trackingNumbers: ['1Z7ETB6V2995084941', '1Z1117WWE100128063'],
        fromFileUpload: false,
      },
    };
    it('should add warehouse scan', () => {
      service.addWarehouseScan(warehouseOutboundRequest).subscribe((event) => {
        expect(event.response).toEqual({ whseScans: [] });
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}inbound-scans/add-warehouse-scan`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        response: { whseScans: [] },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}inbound-scans/add-warehouse-scan`;
      service.addWarehouseScan(warehouseOutboundRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'WarehouseScan Service: add warehouse scan',
          BANNER_TYPE.API_400_ERROR,
          {},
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
