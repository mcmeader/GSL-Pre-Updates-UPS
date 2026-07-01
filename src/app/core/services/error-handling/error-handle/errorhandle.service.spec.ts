import { HttpEventType, HttpHeaders } from '@angular/common/http';
import { TestBed } from '@angular/core/testing';
import { take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorMessageService } from '../error-message/errormessage.service';
import { ErrorhandleService } from './errorhandle.service';

describe('ErrorhandleService', () => {
  let service: ErrorhandleService;
  let errorMessageSpy: jasmine.SpyObj<ErrorMessageService>;
  let spyCommonUtils: jasmine.SpyObj<CommonUtils>;
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: ErrorMessageService,
          useValue: jasmine.createSpyObj(ErrorMessageService, ['add']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['updateBannerType']),
        },
      ],
    });
    service = TestBed.inject(ErrorhandleService);
    errorMessageSpy = TestBed.inject(
      ErrorMessageService,
    ) as jasmine.SpyObj<ErrorMessageService>;
    spyCommonUtils = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('handleError', () => {
    it('should handle any 400 error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          400,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_ERROR,
          );
          done();
        });
    });

    it('should handle any 401 error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          401,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_UNAUTHORIZED,
          );
          done();
        });
    });

    it('should handle any 403 error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          403,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_FORBIDDEN,
          );
          done();
        });
    });

    it('should handle any 404 error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          404,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_NOT_FOUND,
          );
          done();
        });
    });

    it('should handle any 500 error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          500,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_ERROR,
          );
          done();
        });
    });

    it('should handle any 503 error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          503,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_ERROR,
          );
          done();
        });
    });

    it('should handle any unspecified error', (done) => {
      const expectedErrorLog =
        'Service Test Service: New Message failed: undefined';

      service
        .handleError(
          {
            message: 'test',
            name: 'HttpErrorResponse',
            error: undefined,
            ok: false,
            headers: new HttpHeaders(),
            status: 0,
            statusText: '',
            url: null,
            type: HttpEventType.ResponseHeader,
          },
          900,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe(() => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_ERROR,
          );
          done();
        });
    });
  });
});
