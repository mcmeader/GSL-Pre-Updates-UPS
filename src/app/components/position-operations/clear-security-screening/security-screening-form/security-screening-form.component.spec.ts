import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import { ClearSecurityScreeningService } from '@services/position-operations/clear-security-screening/clear-security-screening.service';
import { mockMethods } from '@shared/mock-api-return-values.constants';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { SecurityScreeningFormComponent } from './security-screening-form.component';

describe('SecurityScreeningFormComponent', () => {
  let component: SecurityScreeningFormComponent;
  let fixture: ComponentFixture<SecurityScreeningFormComponent>;
  let clearSecurityScreeningService: MockedObject<ClearSecurityScreeningService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [SecurityScreeningFormComponent],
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
    ) as MockedObject<ClearSecurityScreeningService>;
    clearSecurityScreeningService.getSecurityScreeningMethods.mockReturnValue(
      of({
        deviceStatus: '',
        response: {
          methods: mockMethods,
        },
        status: 'ok',
        code: 200,
      }),
    );
    clearSecurityScreeningService.getCommodityVerification.mockReturnValue(
      of({
        deviceStatus: '',
        response: {
          methods: mockMethods,
        },
        status: 'ok',
        code: 200,
      }),
    );
    clearSecurityScreeningService.submitClearSecurity.mockReturnValue(
      of({
        status: 'ok',
        code: 200,
      }),
    );
    clearSecurityScreeningService.submitClearCommodity.mockReturnValue(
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
      expect(secondaryScreeningControl?.enabled).toBe(true);
    });
    it('should check form value changes when screen type is SEC SCR 2 and disable secondaryScreening ', () => {
      const secondaryScreeningControl =
        component.getFormControl('secondaryScreening');
      component.securityScreeningForm?.get('screeningType')?.patchValue('10');
      component.formValueChanges();
      expect(secondaryScreeningControl?.disabled).toBe(true);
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
      const submitClearRequest = vi.spyOn(component, 'submitClearRequest');
      component.submit();
      expect(submitClearRequest).toHaveBeenCalled();
    });
  });
});
