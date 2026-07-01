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
import {
  mockHttpErrorResponse,
  mockWarehouseOutbound,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { WarehouseOutboundRequest } from '../../../models/inbound/warehouse-scan';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { WarehouseOutboundService } from './warehouse-outbound.service';

describe('WarehouseOutboundService', () => {
  let service: WarehouseOutboundService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        WarehouseOutboundService,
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
    service = TestBed.inject(WarehouseOutboundService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(WarehouseOutboundService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('outboundScan', () => {
    const warehouseOutboundRequest: WarehouseOutboundRequest = {
      sortDate: '2024-01-20',
      sortCode: '1234',
      trackingNumbers: ['1Z7ETB6V2995084941', '1Z1117WWE100128063'],
      fromFileUpload: false,
    };
    it('should get warehouse outboundScan', () => {
      service.outboundScan(warehouseOutboundRequest).subscribe((event) => {
        expect(event.response.whseScans).toEqual(mockWarehouseOutbound);
      });
      const request = httpMock.expectOne(`${service.baseUrl}/outbound/scan/`);
      expect(request.request.method).toBe('POST');
      request.flush({
        response: { whseScans: mockWarehouseOutbound },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/outbound/scan/`;
      service.outboundScan(warehouseOutboundRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'WarehouseOutbound Service: outbound scan',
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
