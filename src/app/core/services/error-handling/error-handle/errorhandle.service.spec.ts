import { TestBed } from '@angular/core/testing';
import { mockHttpErrorResponse } from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { take } from 'rxjs/operators';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import type { MockedObject } from 'vitest';
import { ErrorMessageService } from '../error-message/errormessage.service';
import { ErrorhandleService } from './errorhandle.service';
describe('ErrorhandleService', () => {
  let service: ErrorhandleService;
  let errorMessageSpy: MockedObject<ErrorMessageService>;
  let spyCommonUtils: MockedObject<CommonUtils>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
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
    ) as MockedObject<ErrorMessageService>;
    spyCommonUtils = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('handleError', () => {
    it('should handle any error', async () => {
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
          expect(value).toBe(false);
        });
    });
  });
});
