import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ERROR_MESSAGES } from '../../exceptions-form/sub-screens/exception-entry/exception-entry.constants';
import { REPRINT_LABEL } from '../common-constants.constants';
import { CommonExceptionsUtils } from './common-exceptions.utils';

describe('CommonExceptionsUtils', () => {
  let service: CommonExceptionsUtils;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;
  let mockExceptionService: jasmine.SpyObj<ExceptionsService>;

  beforeEach(() => {
    mockCommonUtils = jasmine.createSpyObj('CommonUtils', [
      'updateBannerType',
      'updateBannerType400Error',
      'updateLoadingModal',
      'convertBase64toPdf',
      'isStateProvinceOptional',
    ]);

    mockExceptionService = jasmine.createSpyObj('ExceptionsService', [
      'reprintExceptionsLabel',
    ]);

    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        CommonExceptionsUtils,
        FormBuilder,
        { provide: CommonUtils, useValue: mockCommonUtils },
        { provide: ExceptionsService, useValue: mockExceptionService },
      ],
    });

    service = TestBed.inject(CommonExceptionsUtils);
  });

  describe('getShipperId', () => {
    it('should extract shipper ID for valid 1Z tracking number', () => {
      const result = service.getShipperId('1Z123456789');
      expect(result).toBe('123456');
    });

    it('should return null for non-1Z tracking numbers', () => {
      const result = service.getShipperId('PTN123456');
      expect(result).toBeNull();
    });
  });

  describe('checkAddToBatchErrors', () => {
    it('should set invalidAccount error correctly', () => {
      const form = new FormBuilder().group({
        trackingNumbers: [],
      });
      const currTrackingNum = { errors: {} } as any;
      const result = {
        error: { code: 400, message: ERROR_MESSAGES.INVALID_ACCOUNT },
      } as any;

      service.checkAddToBatchErrors(currTrackingNum, result, form);
      expect(
        form.get('trackingNumbers')?.hasError('invalidAccount'),
      ).toBeTrue();
      expect(currTrackingNum.errors.invalidError).toBeTrue();
    });

    it('should set invalidTrackingNumber error correctly', () => {
      const form = new FormBuilder().group({ trackingNumbers: [] });
      const currTrackingNum = { errors: {} } as any;
      const result = {
        error: { code: 400, message: ERROR_MESSAGES.INVALID_TRACKING_NUMBER },
      } as any;

      service.checkAddToBatchErrors(currTrackingNum, result, form);
      expect(currTrackingNum.errors.invalidShipperNumber).toBeTrue();
    });

    it('should set duplicateAccount error correctly', () => {
      const form = new FormBuilder().group({ trackingNumbers: [] });
      const currTrackingNum = { errors: {} } as any;
      const result = {
        error: { code: 400, message: ERROR_MESSAGES.TRACKING_EXISTS },
      } as any;

      service.checkAddToBatchErrors(currTrackingNum, result, form);
      expect(
        form.get('trackingNumbers')?.hasError('duplicateAccount'),
      ).toBeTrue();
    });

    it('should set fullBatch error correctly', () => {
      const form = new FormBuilder().group({ trackingNumbers: [] });
      const currTrackingNum = { errors: {} } as any;
      const result = {
        error: { code: 400, message: ERROR_MESSAGES.FULL_BATCH },
      } as any;

      service.checkAddToBatchErrors(currTrackingNum, result, form);
      expect(currTrackingNum.errors.fullBatch).toBeTrue();
    });

    it('should set intercept error correctly', () => {
      const form = new FormBuilder().group({ trackingNumbers: [] });
      const currTrackingNum = { errors: {} } as any;
      const result = {
        error: { code: 400, message: ERROR_MESSAGES.INTERCEPT_ERROR },
      } as any;

      service.checkAddToBatchErrors(currTrackingNum, result, form);
      expect(currTrackingNum.errors.intercept).toBeTrue();
    });

    it('should trigger banner update for 500 error', () => {
      const form = new FormBuilder().group({ trackingNumbers: [] });
      const currTrackingNum = { errors: {} } as any;
      const result = { error: { code: 500, message: 'Server error' } } as any;

      service.checkAddToBatchErrors(currTrackingNum, result, form);
      expect(mockCommonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_ERROR,
      );
    });
  });

  describe('reprintLabels', () => {
    it('should call convertBase64toPdf when reprint succeeds', (done) => {
      const mockResponse = { response: 'base64data' };
      mockExceptionService.reprintExceptionsLabel.and.returnValue(
        of(mockResponse),
      );

      service.reprintLabels('1Z12345', 'EXPRESS').subscribe(() => {
        expect(mockCommonUtils.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(mockCommonUtils.convertBase64toPdf).toHaveBeenCalledWith(
          'base64data',
          '1Z12345',
        );
        done();
      });
    });

    it('should handle 401 error and trigger API_UNAUTHORIZED banner', (done) => {
      const err = { error: 401 };
      mockExceptionService.reprintExceptionsLabel.and.returnValue(
        throwError(() => err),
      );

      service.reprintLabels('1Z12345', 'EXPRESS').subscribe(() => {
        expect(mockCommonUtils.updateBannerType).toHaveBeenCalledWith(
          BANNER_TYPE.API_UNAUTHORIZED,
        );
        done();
      });
    });

    it('should handle generic error and show FAILED_DOWNLOAD banner', (done) => {
      const err = { error: 400 };
      mockExceptionService.reprintExceptionsLabel.and.returnValue(
        throwError(() => err),
      );

      service.reprintLabels('1Z12345', 'EXPRESS').subscribe(() => {
        expect(mockCommonUtils.updateBannerType400Error).toHaveBeenCalledWith(
          REPRINT_LABEL.FAILED_DOWNLOAD,
        );
        expect(mockCommonUtils.updateLoadingModal).toHaveBeenCalledWith(false);
        done();
      });
    });
  });

  describe('initializeForm', () => {
    it('should initialize form with disabled address forms', () => {
      const form = service.initializeForm({ location: {} } as any);
      expect(form.get('originalCustomer')?.disabled).toBeTrue();
      expect(form.get('newCustomer')?.disabled).toBeTrue();
    });

    it('should call removeRequiredState when location is not null', () => {
      spyOn<any>(service, 'removeRequiredState');
      service.initializeForm({ location: { name: 'Toronto' } } as any);
      expect((service as any).removeRequiredState).toHaveBeenCalled();
    });
  });

  describe('removeRequiredState', () => {
    it('should clear validators when isStateProvinceOptional is true', () => {
      mockCommonUtils.isStateProvinceOptional.and.returnValue(true);
      const form = service.initializeForm({ location: {} } as any);

      (service as any).removeRequiredState(
        { location: { address: { isoCode: 'CA' } }, groupCode: 'EU' },
        form,
      );

      const validator1 = form.get('originalCustomer.polDivOne')?.validator;
      expect(validator1).toBeNull();
    });

    it('should leave validators when isStateProvinceOptional is false', () => {
      mockCommonUtils.isStateProvinceOptional.and.returnValue(false);
      const form = service.initializeForm({ location: {} } as any);

      (service as any).removeRequiredState(
        { location: { address: { isoCode: 'CA' } } },
        form,
      );

      const validator1 = form.get('originalCustomer.polDivOne')?.validator;
      expect(validator1).toBeTruthy();
    });
  });
});
