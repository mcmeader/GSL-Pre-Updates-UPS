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
import {
  mockEdiErrorReports,
  mockEdiGroupReports,
  mockEDIReport,
  mockErrorReports,
  mockHttpErrorResponse,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { EdiReportsService } from './edi-reports.service';

describe('EdiReportsService', () => {
  let service: EdiReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        EdiReportsService,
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
    service = TestBed.inject(EdiReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(EdiReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getEdiReport', () => {
    it('should get EDI Report', () => {
      service.getEdiReport().subscribe((event) => {
        expect(event.response.ediReport).toEqual(mockEDIReport);
      });
      const request = httpMock.expectOne(`${service.baseUrl}EDI-Report`);
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          ediReport: mockEDIReport,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}EDI-Report`;
      service.getEdiReport().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EdiReports Service: EDI Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getEdiGroupReport', () => {
    it('should get EDI Group Report', () => {
      service.getEdiGroupReport().subscribe((event) => {
        expect(event.response.ediGroupReport).toEqual(mockEdiGroupReports);
      });
      const request = httpMock.expectOne(`${service.baseUrl}EDI-Group-Report`);
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          ediGroupReport: mockEdiGroupReports,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}EDI-Group-Report`;
      service.getEdiGroupReport().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EdiReports Service: EDI Group Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getEdiErrorReport', () => {
    it('should get EDI Group Report', () => {
      service.getEdiErrorReport().subscribe((event) => {
        expect(event.response.ediErrorReport).toEqual(mockEdiErrorReports);
      });
      const request = httpMock.expectOne(`${service.baseUrl}EDI-Error-Report`);
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          ediErrorReport: mockEdiErrorReports,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}EDI-Error-Report`;
      service.getEdiErrorReport().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EdiReports Service: EDI Error Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getGroupErrorReport', () => {
    it('should get Group Error Report', () => {
      service.getGroupErrorReport().subscribe((event) => {
        expect(event.response.ediGroupErrorReport).toEqual(mockErrorReports);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}EDI-Group-Error-Report`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          ediGroupErrorReport: mockErrorReports,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}EDI-Group-Error-Report`;
      service.getGroupErrorReport().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EdiReports Service: Group Error Report',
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
