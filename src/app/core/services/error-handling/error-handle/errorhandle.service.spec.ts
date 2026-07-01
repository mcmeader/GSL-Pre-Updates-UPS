import { TestBed } from '@angular/core/testing';
import { take } from 'rxjs/operators';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { mockHttpErrorResponse } from 'src/app/components/shared/mock-api-return-values.constants';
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
    it('should handle any error', (done) => {
      const expectedErrorLog = 'Service Test Service: New Message failed: test';

      service
        .handleError<boolean>(
          mockHttpErrorResponse(''),
          400,
          'Test Service: New Message',
        )
        .pipe(take(1))
        .subscribe((value) => {
          expect(errorMessageSpy.add).toHaveBeenCalledWith(expectedErrorLog);
          expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
            BANNER_TYPE.API_ERROR,
          );
          expect(value).toBeFalse();
          done();
        });
    });
  });
});
