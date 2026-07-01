import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import {
  mockHttpErrorResponse,
  mockMovements,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { EndOutboundScanGleService } from './end-outbound-scan-gle.service';

describe('EndOutboundScanGleService', () => {
  let service: EndOutboundScanGleService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        EndOutboundScanGleService,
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
    service = TestBed.inject(EndOutboundScanGleService);
  });

  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(EndOutboundScanGleService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('getStoppableMovements', () => {
    it('should get Stoppable Movements', () => {
      service.getStoppableMovements().subscribe((event) => {
        expect(event.response.mvmts).toEqual(mockMovements);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/get-stoppable-mvmts`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          mvmts: mockMovements,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/get-stoppable-mvmts`;
      service.getStoppableMovements().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EndOutboundScanGle Service: Movements',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('closeMovement', () => {
    it('should close Movement', () => {
      service.closeMovement(mockMovements[0]).subscribe((event) => {
        expect(event.status).toEqual('OK');
      });
      const request = httpMock.expectOne(`${service.baseUrl}/close-movement`);
      expect(request.request.method).toBe('POST');
      request.flush({
        status: 'OK',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}/close-movement`;
      service.closeMovement(mockMovements[0]).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'EndOutboundScanGle Service: Close Movement',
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
