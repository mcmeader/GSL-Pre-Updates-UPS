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
import type { DepartLoadRequest } from '@models/arrive-depart/depart.model';
import {
  DEPART_MANUAL_LOAD_REQUEST,
  mockHttpErrorResponse,
  mockOperations,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { DepartService } from './depart.service';

describe('DepartService', () => {
  let service: DepartService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        DepartService,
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
    service = TestBed.inject(DepartService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(DepartService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getDepartLoads', () => {
    it('should get depart Loads', () => {
      service.getDepartLoads().subscribe((event) => {
        expect(event.response.departLoads).toEqual([]);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-depart-loads`);
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          departLoads: [],
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-depart-loads`;
      service.getDepartLoads().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Depart Service: get depart loads',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('departManualLoads', () => {
    it('should get Depart Loads', () => {
      service
        .departManualLoads(DEPART_MANUAL_LOAD_REQUEST)
        .subscribe((event) => {
          expect(event.code).toBe(200);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}manual-depart-loads`,
      );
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
      const url = `${service.baseUrl}manual-depart-loads`;
      service.departManualLoads(DEPART_MANUAL_LOAD_REQUEST).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Depart Service: get depart loads',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('departLoads', () => {
    const mockDepartLoadRequest: DepartLoadRequest = {
      ...mockOperations[0],
      departDate: '2024-11-04',
      departTime: '',
      theList: '',
      localTime: '',
    };
    it('should get Depart Loads', () => {
      service.departLoads(mockDepartLoadRequest).subscribe((event) => {
        expect(event.code).toBe(200);
      });
      const request = httpMock.expectOne(`${service.baseUrl}depart`);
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
      const url = `${service.baseUrl}depart`;
      service.departLoads(mockDepartLoadRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'Depart Service: update depart load',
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
