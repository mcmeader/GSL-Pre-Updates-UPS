import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { of } from 'rxjs';
import { mockMethods } from 'src/app/components/shared/mock-api-return-values.constants';
import { ClearSecurityScreeningService } from 'src/app/core/services/position-operations/clear-security-screening/clear-security-screening.service';
import { SecurityScreeningFormComponent } from './security-screening-form.component';

describe('SecurityScreeningFormComponent', () => {
  let component: SecurityScreeningFormComponent;
  let fixture: ComponentFixture<SecurityScreeningFormComponent>;
  let clearSecurityScreeningService: jasmine.SpyObj<ClearSecurityScreeningService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SecurityScreeningFormComponent],
      providers: [
        FormBuilder,
        {
          provide: ClearSecurityScreeningService,
          useValue: jasmine.createSpyObj(ClearSecurityScreeningService, [
            'getSortCodes',
            'getSecurityScreeningMethods',
            'getCommodityVerification',
            'submitClearSecurity',
            'submitClearCommodity',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SecurityScreeningFormComponent);
    component = fixture.componentInstance;
    clearSecurityScreeningService = TestBed.inject(
      ClearSecurityScreeningService,
    ) as jasmine.SpyObj<ClearSecurityScreeningService>;
    clearSecurityScreeningService.getSecurityScreeningMethods.and.returnValue(
      of({
        deviceStatus: '',
        response: {
          methods: mockMethods,
        },
        status: 'ok',
        code: 200,
      }),
    );
    clearSecurityScreeningService.getCommodityVerification.and.returnValue(
      of({
        deviceStatus: '',
        response: {
          methods: mockMethods,
        },
        status: 'ok',
        code: 200,
      }),
    );
    clearSecurityScreeningService.submitClearSecurity.and.returnValue(
      of({
        status: 'ok',
        code: 200,
      }),
    );
    clearSecurityScreeningService.submitClearCommodity.and.returnValue(
      of({
        status: 'ok',
        code: 200,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('formValueChanges', () => {
    it('should check form value changes when screen type is SEC SCR 1 and enable secondaryScreening ', () => {
      const secondaryScreeningControl =
        component.getFormControl('secondaryScreening');
      component.securityScreeningForm?.get('screeningType')?.patchValue('04');
      component.formValueChanges();
      expect(secondaryScreeningControl?.enabled).toBeTrue();
    });
    it('should check form value changes when screen type is SEC SCR 2 and disable secondaryScreening ', () => {
      const secondaryScreeningControl =
        component.getFormControl('secondaryScreening');
      component.securityScreeningForm?.get('screeningType')?.patchValue('10');
      component.formValueChanges();
      expect(secondaryScreeningControl?.disabled).toBeTrue();
    });
    it('should check form value changes when screen type is COMM VERIF and clear screeningMethod ', () => {
      const screeningMethodControl =
        component.getFormControl('screeningMethod');
      component.securityScreeningForm?.get('screeningType')?.patchValue('15');
      component.formValueChanges();
      expect(screeningMethodControl?.value).toBeNull();
    });
  });
  describe('submitForm', () => {
    it('should submit form value and close modal', () => {
      const submitClearRequest = spyOn(component, 'submitClearRequest');
      component.submit();
      expect(submitClearRequest).toHaveBeenCalled();
    });
  });
});
