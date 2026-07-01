import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { CrossReferenceService } from '@services/inbound/cross-reference/cross-reference.service';
import { of } from 'rxjs';
import { CrossReferenceComponent } from './cross-reference.component';
import { FORM_CONTROLS } from './cross-reference.constants';

describe('CrossReferenceComponent', () => {
  let component: CrossReferenceComponent;
  let fixture: ComponentFixture<CrossReferenceComponent>;
  let crossReferenceService: MockedObject<CrossReferenceService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [CrossReferenceComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CrossReferenceService,
          useValue: jasmine.createSpyObj(CrossReferenceService, [
            'crossReference',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(CrossReferenceComponent);
    component = fixture.componentInstance;

    crossReferenceService = TestBed.inject(
      CrossReferenceService,
    ) as MockedObject<CrossReferenceService>;
    crossReferenceService.crossReference.mockReturnValue(
      of({
        status: 'success',
        code: 200,
        message: 'XRefScan.completed"',
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should defined form', () => {
    component.initForm();
    expect(component.crossReferenceForm).toBeDefined();
  });
  it('should reset validation flag', () => {
    component.resetValidationFlag();
    expect(component.isInvalid()).toBe(false);
    expect(component.isSame()).toBe(false);
  });

  describe('submit', () => {
    it('should display error when invalid tracking number is entered ', () => {
      component.crossReferenceForm.get(FORM_CONTROLS.OLD)?.setValue('12345678');
      component.crossReferenceForm
        .get(FORM_CONTROLS.NEW)
        ?.setValue('123456789');
      crossReferenceService.crossReference.mockReturnValue(
        of({
          status: 'failed',
          code: 200,
          message: 'Something went wrong"',
        }),
      );
      component.submit();
      expect(component.isInvalid()).toBe(true);
    });
    it('should display error when same tracking number is entered ', () => {
      component.crossReferenceForm.get(FORM_CONTROLS.OLD)?.setValue('12345678');
      component.crossReferenceForm.get(FORM_CONTROLS.NEW)?.setValue('12345678');
      component.submit();
      expect(component.isSame()).toBe(true);
    });
    it('should check form submitted when valid tracking number is entered ', () => {
      component.crossReferenceForm
        .get(FORM_CONTROLS.OLD)
        ?.setValue('1Z1801890120203966');
      component.crossReferenceForm
        .get(FORM_CONTROLS.NEW)
        ?.setValue('1Z1801890120203947');

      component.submit();
      expect(component.isFormSubmitted).toBe(false);
    });
  });
});
