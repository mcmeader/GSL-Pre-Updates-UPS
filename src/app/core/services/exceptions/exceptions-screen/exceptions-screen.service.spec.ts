import {
  HttpErrorResponse,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  AddToBatchRequest,
  ValidateSubmitRequestBody,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';
import { ExceptionSubmitRequest } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { ExceptionsScreenService } from './exceptions-screen.service';

describe('ExceptionsScreenService', () => {
  let service: ExceptionsScreenService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        ExceptionsScreenService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'updateBannerType',
            'lockUpdateLoadingModal',
          ]),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(ExceptionsScreenService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getExceptionEventTypes', () => {
    it('should get Exception event types', () => {
      service.getExceptionEventTypes().subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}eventtypes`);
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}eventtypes`;
      service.getExceptionEventTypes().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Error obtaining Event Types',
          BANNER_TYPE.EXCEPTION_EVENT_TYPES_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getExceptionReasons', () => {
    it('should get Exception reasons', () => {
      service.getExceptionReasons('Test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}reasons?eventCode=Test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}reasons?eventCode=Test`;
      service.getExceptionReasons('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Error obtaining Reasons',
          BANNER_TYPE.EXCEPTION_REASONS_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getExceptionResolutions', () => {
    it('should get Exception Resolutions', () => {
      service.getExceptionResolutions('Test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}resolutions?reasonCode=Test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}resolutions?reasonCode=Test`;
      service.getExceptionResolutions('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Error obtaining Resolutions',
          BANNER_TYPE.EXCEPTION_RESOLUTION_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getExceptionStatuses', () => {
    it('should get Exception Statuses', () => {
      service.getExceptionStatuses('Test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}statuses?reasonCode=Test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}statuses?reasonCode=Test`;
      service.getExceptionStatuses('Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Error obtaining Statuses',
          BANNER_TYPE.EXCEPTION_STATUSES_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('addToBatch', () => {
    const batch = {} as AddToBatchRequest;
    it('should add batch', () => {
      service.addToBatch('test', batch).subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}addtobatch`);
      expect(request.request.method).toBe('POST');
      expect(request.request.headers.get('location')).toBe('test');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}addtobatch`;
      service.addToBatch('test', batch).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Error attempting to create Exception Batch',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('submitException', () => {
    const batch = {} as ExceptionSubmitRequest;
    it('should exception batch by locationCode', () => {
      service.submitException('test', batch).subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}submit`);
      expect(request.request.method).toBe('POST');
      expect(request.request.headers.get('location')).toBe('test');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}submit`;
      service.submitException('test', batch).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Error attempting to create Exception Batch',
          BANNER_TYPE.API_400_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getExceptionsTable', () => {
    it('should get recent scans', () => {
      service.getExceptionsTable().subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}table`);
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}table`;
      service.getExceptionsTable().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Get Exceptions Table',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getServiceLevels', () => {
    it('should get list of available service levels', () => {
      service.getServiceLevels().subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}serviceleveltypes`);
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}serviceleveltypes`;
      service.getServiceLevels().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Get Service Level Types',
          BANNER_TYPE.EXCEPTION_SERVICE_LEVELS_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getValidateSubmit', () => {
    it('should get correct screen to show user based on selected types', () => {
      const testBatch: ValidateSubmitRequestBody = {
        status: '1',
        eventType: '1',
        reason: '1',
      };
      service.getValidateSubmit('test', testBatch).subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}validatesubmit?status=1&eventType=1&reason=1`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const testBatch: ValidateSubmitRequestBody = {
        status: '1',
        eventType: '1',
        reason: '1',
      };
      const url = `${service.baseUrl}validatesubmit?status=1&eventType=1&reason=1`;
      service.getValidateSubmit('test', testBatch).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Exceptions Screen Service: Validate Submit Request',
          BANNER_TYPE.EXCEPTION_VALIDATE_ERROR,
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
