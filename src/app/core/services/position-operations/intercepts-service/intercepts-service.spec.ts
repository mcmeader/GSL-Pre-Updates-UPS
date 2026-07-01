import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { mockHttpErrorResponse } from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { InterceptsService } from './intercepts-service';

describe('InterceptsService', () => {
  let service: InterceptsService;
  let httpMock: HttpTestingController;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandlerSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    const commonUtilsSpyObj = jasmine.createSpyObj('CommonUtils', [
      'updateLoadingModal',
    ]);
    const errorHandlerSpyObj = jasmine.createSpyObj('ErrorhandleService', [
      'handleError',
    ]);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        InterceptsService,
        { provide: CommonUtils, useValue: commonUtilsSpyObj },
        { provide: ErrorhandleService, useValue: errorHandlerSpyObj },
      ],
    });

    service = TestBed.inject(InterceptsService);
    httpMock = TestBed.inject(HttpTestingController);
    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandlerSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('#getIntercepts', () => {
    // it('should return expected intercepts (HttpClient called once)', () => {
    //   const expectedResponse: InterceptSummaryResponse = {
    //     code: 200,
    //     status: 'Success',
    //     deviceStatus: 'Active',
    //     response: {
    //       intercepts: MOCK_TABLE_CONSTS,
    //     },
    //   };

    //   service.getIntercepts().subscribe((response) => {
    //     expect(response).toEqual(expectedResponse);
    //   });

    //   const req = httpMock.expectOne(
    //     `${environment.apiUrl}/intercept/gslwebrdf/intercept/get-intercepts`,
    //   );
    //   expect(req.request.method).toBe('GET');
    //   req.flush(expectedResponse);

    //   expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    //   expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    // });

    it('should handle error', () => {
      const errorResponse = new ErrorEvent('Network error');

      service.getIntercepts().subscribe(
        () => fail('expected an error, not intercepts'),
        () => expect(errorHandlerSpy.handleError).toHaveBeenCalled(),
      );

      const req = httpMock.expectOne(
        `${environment.apiUrl}/intercept/gslwebrdf/intercept/get-intercepts`,
      );
      req.error(errorResponse);

      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('#addLocalIntercept', () => {
    // it('should add a local intercept and return response', () => {
    //   const intercept = { trackingNumber: '12345' };
    //   const expectedResponse: AddInterceptSummaryResponse = {
    //     code: 200,
    //     status: 'Success',
    //     deviceStatus: 'Active',
    //     response: {
    //       data: MOCK_TABLE_CONSTS[0],
    //     },
    //   };

    //   service.addLocalIntercept(intercept).subscribe((response) => {
    //     expect(response).toEqual(expectedResponse);
    //   });

    //   const req = httpMock.expectOne(
    //     `${environment.apiUrl}/intercept/gslwebrdf/local-intercept/add`,
    //   );
    //   expect(req.request.method).toBe('POST');
    //   req.flush(expectedResponse);

    //   expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    //   expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    // });

    it('should handle error', () => {
      const errorResponse = new ErrorEvent('Network error');

      service.addLocalIntercept({ trackingNumber: '12345' }).subscribe(
        () => fail('expected an error, not response'),
        () => expect(errorHandlerSpy.handleError).toHaveBeenCalled(),
      );

      const req = httpMock.expectOne(
        `${environment.apiUrl}/intercept/gslwebrdf/local-intercept/add`,
      );
      req.error(errorResponse);

      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('cancelLocalIntercept', () => {
    it('should cancel Local Intercept', () => {
      service
        .cancelLocalIntercept({
          trackingNumber: '12345',
        })
        .subscribe((event) => {
          expect(event.status).toEqual('OK');
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/local-intercept/cancel`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    xit('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/local-intercept/cancel`;
      service
        .cancelLocalIntercept({
          trackingNumber: '12345',
        })
        .subscribe(() => {
          expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandlerSpy.handleError).toHaveBeenCalledWith(
            mockHttpErrorResponse(url),
            400,
            'Intercept Service: Cancel Local Intercept',
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
});
