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
import type {
  ArriveLoad,
  CreateArriveLoadRequest,
} from '@models/arrive-depart/arrive.model';
import {
  mockHttpErrorResponse,
  mockOperations,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { ArriveService } from './arrive.service';

describe('ArriveService', () => {
  let service: ArriveService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        ArriveService,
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
    service = TestBed.inject(ArriveService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ArriveService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getArriveLoads', () => {
    it('should get Arrive Loads', () => {
      service.getArriveLoads().subscribe((event) => {
        expect(event.response.arriveLoads).toEqual(mockOperations);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-arrive-loads`);
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          arriveLoads: mockOperations,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-arrive-loads`;
      service.getArriveLoads().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Arrive Service: get arriveable loads',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('arriveManualLoads', () => {
    const arriveManualLoad: CreateArriveLoadRequest = {
      origCC: 'US',
      origSlic: '0759',
      origSort: '04',
      destCC: 'US',
      destSLIC: '0759',
      destSort: '04',
      equipmentNumber: 'UPST23456',
      equipmentType: '04',
      sortDate: '2024-10-18',
      loadServiceLevel: '004',
      arrivalTime: '1042',
      localTime: '1042',
    };
    it('should arrive Manual Loads', () => {
      service.arriveManualLoads(arriveManualLoad).subscribe((event) => {
        expect(event.status).toBe('success');
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}manual-arrive-loads`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        status: 'success',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}manual-arrive-loads`;
      service.arriveManualLoads(arriveManualLoad).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Arrive Service: post arrive manual loads',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('arriveLoads', () => {
    const arriveLoad: ArriveLoad = {
      destCC: 'US',
      destSLIC: '0759',
      destSort: '04',
      ULDNumber: 'UPST23456',
      ULDType: '04',
      sortDate: '2024-10-18',
      serviceLevel: '004',
      arrivalTime: '1042',
      loadCreateDate: '2024-10-18',
      thelist: '',
    };
    it('should arrive Loads', () => {
      service.arriveLoads(arriveLoad).subscribe((event) => {
        expect(event.code).toBe(200);
      });
      const request = httpMock.expectOne(`${service.baseUrl}arrive`);
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        message: 'Success',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}arrive`;
      service.arriveLoads(arriveLoad).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Arrive Service: arrive loads',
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
