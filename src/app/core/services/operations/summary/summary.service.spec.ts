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
import { MOCK_DETAILS_DATA } from 'src/app/components/operations/route-summary/route-details/route-details.constants';
import { MOCK_ROUTE_SUMMARY_RESPONSE } from 'src/app/components/operations/route-summary/route-summary.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { SummaryService } from './summary.service';

describe('SummaryService', () => {
  let service: SummaryService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        SummaryService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['updateLoadingModal']),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(SummaryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getRouteSummary', () => {
    it('should get on route summary', () => {
      service.getRouteSummary('TEST', '04/12/2023').subscribe((event) => {
        expect(event).toEqual(MOCK_ROUTE_SUMMARY_RESPONSE);
      });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }routesummary?locationCode=${'TEST'}&planDate=${'04/12/2023'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_ROUTE_SUMMARY_RESPONSE.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }routesummary?locationCode=${'TEST'}&planDate=${'04/12/2023'}`;
      service.getRouteSummary('TEST', '04/12/2023').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Operations Service: Get Route Summary',
          BANNER_TYPE.ROUTE_SUMMARY_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getRouteDetails', () => {
    it('should get on route details', () => {
      service
        .getRouteDetails('TEST', '04/12/2023', '04/12/2023', '001')
        .subscribe((event) => {
          expect(event).toEqual(MOCK_DETAILS_DATA);
        });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }routedetails?locationCode=${'TEST'}&dateFrom=${'04/12/2023'}&dateTo=${'04/12/2023'}&loop=${'001'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_DETAILS_DATA.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(1);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }routedetails?locationCode=${'TEST'}&dateFrom=${'04/12/2023'}&dateTo=${'04/12/2023'}&loop=${'001'}`;
      service
        .getRouteDetails('TEST', '04/12/2023', '04/12/2023', '001')
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            new HttpErrorResponse({
              error: 'test',
              url: url,
              status: 400,
              statusText: 'Bad Request',
            }),
            400,
            'Operations Service: Get Route Details',
            BANNER_TYPE.TABLE_DATA_ERROR,
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    });
  });

  describe('uploadFile', () => {
    const file = {
      name: '123',
    } as File;
    const formData = new FormData();
    formData.append('file', file);

    it('should edit route', () => {
      service.uploadFile(formData).subscribe((event) => {
        expect(event.code).toEqual(200);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(environment.fileUploadUrl);
      expect(request.request.method).toBe('POST');
      request.flush({ code: 200 });
      httpMock.verify();
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = environment.fileUploadUrl;
      service.uploadFile(formData).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Summary Service: File Upload',
          undefined,
          undefined,
          'fileupload',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
    });
  });
});
