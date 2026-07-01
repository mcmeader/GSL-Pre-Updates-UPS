import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { BANNER_TYPE } from '../../banner/banner.constants';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { PrintShippingLabelComponent } from './print-shipping-label.component';

describe('PrintShippingLabelComponent', () => {
  let component: PrintShippingLabelComponent;
  let fixture: ComponentFixture<PrintShippingLabelComponent>;
  let exceptionsSpy: jasmine.SpyObj<ExceptionsService>;
  let userSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PrintShippingLabelComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: ExceptionsService,
          useValue: jasmine.createSpyObj(ExceptionsService, [
            'printShippingLabel',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'convertBase64toPdf',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrintShippingLabelComponent);
    component = fixture.componentInstance;
    exceptionsSpy = TestBed.inject(
      ExceptionsService,
    ) as jasmine.SpyObj<ExceptionsService>;

    exceptionsSpy.printShippingLabel.and.returnValue(of({ response: '' }));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should create form', () => {
      component.ngOnInit();
      expect(component.printShippingLabelForm.get('stickerId')?.value).toEqual(
        null,
      );
    });
  });

  xdescribe('submit', () => {
    it('should call printShippingLabel Service with provided stickerId', () => {
      component.printShippingLabelForm.get('stickerId')?.setValue('test');
      component.submit();
      expect(exceptionsSpy.printShippingLabel).toHaveBeenCalledWith('test');
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.DOWNLOAD_SUCCESSFUL,
      );
    });
  });
});
