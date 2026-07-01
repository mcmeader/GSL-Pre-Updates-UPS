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
import { MOCK_EXCEPTIONS } from 'src/app/components/shared/mock-api-return-values.constants';
import { EnableDisableRequest } from 'src/app/core/models/admin';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { BuildingScanService } from './building-scan.service';

describe('BuildingScanService', () => {
  let service: BuildingScanService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockUpdateExceptions: EnableDisableRequest = {
    exceptionCodes: [
      {
        site: true,
        group: false,
        description: 'ABANDONMENT',
        enableSite: true,
        enableGroup: false,
      },
    ],
  };

  const mockLocation = 'testLocation';
  const mockLocationGroup = 'testGroup';

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        BuildingScanService,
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
  });

  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(BuildingScanService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllExceptionCodes', () => {
    it('should get all exception codes for the given location', () => {
      service.getAllExceptionCodes(mockLocation).subscribe((event) => {
        expect(event.response.exceptionCodes).toEqual(MOCK_EXCEPTIONS);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-all-exception-codes`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { exceptionCodes: MOCK_EXCEPTIONS } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-all-exception-codes`;
      service.getAllExceptionCodes(mockLocation).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Building Scan Service: Get All Exception Codes',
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

  describe('enableDisableExceptions', () => {
    it('should update excpetions for provided location and location group', () => {
      service
        .enableDisableExceptions(
          mockUpdateExceptions,
          mockLocation,
          mockLocationGroup,
        )
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        });
      const request = httpMock.expectOne(`${service.baseUrl}enable-disable`);
      expect(request.request.method).toBe('POST');
      request.flush({ response: {} });
      httpMock.verify();

      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}enable-disable`;
      service
        .enableDisableExceptions(
          mockUpdateExceptions,
          mockLocation,
          mockLocationGroup,
        )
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
            'Building Scan Service: Enable/Disable Exceptions',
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
