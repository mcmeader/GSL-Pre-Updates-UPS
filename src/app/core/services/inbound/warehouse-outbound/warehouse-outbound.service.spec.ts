import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import type { WarehouseOutboundRequest } from '@models/inbound/warehouse-scan';
import {
  mockHttpErrorResponse,
  mockWarehouseOutbound,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { WarehouseOutboundService } from './warehouse-outbound.service';

describe('WarehouseOutboundService', () => {
  let service: WarehouseOutboundService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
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
