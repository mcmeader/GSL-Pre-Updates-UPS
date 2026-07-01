import {
  HttpParams,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import type { CloseActiveCarryOverLoadsRequest } from '@models/position-operations/carry-over-loads.model';
import type { GleLoadsRequest } from '@models/position-operations/outbound-scan-gle.model';
import {
  MOCK_CARRY_OVER_LOADS,
  MOCK_GET_GLE_RESPONSE,
  mockHttpErrorResponse,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type { MockedObject } from 'vitest';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { ActiveCarryOverLoadsService } from './active-carry-over-loads.service';

describe('ActiveCarryOverLoadsService', () => {
  let service: ActiveCarryOverLoadsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        ActiveCarryOverLoadsService,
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
    service = TestBed.inject(ActiveCarryOverLoadsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ActiveCarryOverLoadsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getActiveLoads', () => {
    it('should get active loads ', () => {
      service.getActiveLoads().subscribe((event) => {
        expect(event.response.carryOverLoads).toEqual(MOCK_CARRY_OVER_LOADS);
      });
      const request = httpMock.expectOne(`${service.baseUrl}/get-active-loads`);
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          carryOverLoads: MOCK_CARRY_OVER_LOADS,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      // expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/get-active-loads`;
      service.getActiveLoads().subscribe(() => {
        // expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          undefined as any,
          'Active Carry Over Load Service: Get Loads',
          BANNER_TYPE.TABLE_DATA_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('closeActiveLoad', () => {
    const closeActiveCarryOverLoadsRequest: CloseActiveCarryOverLoadsRequest = {
      ...MOCK_CARRY_OVER_LOADS[0],
      pctFull: '',
      closeDate: '',
      time: '',
    };
    it('should close active load ', () => {
      service
        .closeActiveLoad(closeActiveCarryOverLoadsRequest)
        .subscribe((event) => {
          expect(event.response.carryOverLoads).toEqual(MOCK_CARRY_OVER_LOADS);
        });
      const request = httpMock.expectOne(`${service.baseUrl}/close`);
      expect(request.request.method).toBe('POST');
      request.flush({
        response: {
          carryOverLoads: MOCK_CARRY_OVER_LOADS,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      // expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/close`;
      service
        .closeActiveLoad(closeActiveCarryOverLoadsRequest)
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            mockHttpErrorResponse(url),
            undefined as any,
            'Active Carry Over Load Service: Close Load',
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
  describe('getGleLoads', () => {
    const gleLoadsRequest: GleLoadsRequest = {
      ...MOCK_CARRY_OVER_LOADS[0],
      childLoads: [],
      originSort: '',
      sortDate: '',
      sortCode: '',
      belt: '',
      bay: '',
    };
    const params = new HttpParams({ fromObject: { ...gleLoadsRequest } });

    it('should get gle loads', () => {
      service.getGleLoads(gleLoadsRequest).subscribe((event) => {
        expect(event.response).toEqual(MOCK_GET_GLE_RESPONSE.response);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/get-gle-loads?${params}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_GET_GLE_RESPONSE.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/get-gle-loads?${params}`;
      service.getGleLoads(gleLoadsRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          undefined as any,
          'Active Carry Over Load Service: Get GLE Load',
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
