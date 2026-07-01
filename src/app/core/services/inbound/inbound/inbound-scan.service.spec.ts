import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { InboundScanRequest } from '@models/inbound/inbound-scan';
import { mockHttpErrorResponse } from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type { MockedObject } from 'vitest';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { InboundScanService } from './inbound-scan.service';

describe('InboundScanService', () => {
  let service: InboundScanService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        InboundScanService,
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
    service = TestBed.inject(InboundScanService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(InboundScanService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('addInboundScan', () => {
    const inboundScanRequest: InboundScanRequest = {
      request: [
        {
          sortDate: '2024-01-20',
          sortCode: '1234',
          trackingNumber: '1Z7ETB6V2995084941',
        },
      ],
    };
    it('should add InboundScan', () => {
      service.addInboundScan(inboundScanRequest).subscribe((event) => {
        expect(event.response.webResponse).toEqual([]);
      });
      const request = httpMock.expectOne(`${service.baseUrl}/add-inbound-scan`);
      expect(request.request.method).toBe('POST');
      request.flush({
        response: { webResponse: [] },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/add-inbound-scan`;
      service.addInboundScan(inboundScanRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'InboundScanService: add InboundScan',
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
