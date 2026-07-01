import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBuilder } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { CrossReferenceService } from 'src/app/core/services/inbound/cross-reference/cross-reference.service';
import { WarningModalComponent } from '../../shared/modal/warning-modal/warning-modal.component';
import { CrossReferenceComponent } from './cross-reference.component';
import { CONST, FORM_CONTROLS } from './cross-reference.constants';

describe('CrossReferenceComponent', () => {
  let component: CrossReferenceComponent;
  let fixture: ComponentFixture<CrossReferenceComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let crossReferenceService: jasmine.SpyObj<CrossReferenceService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CrossReferenceComponent],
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
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    crossReferenceService = TestBed.inject(
      CrossReferenceService,
    ) as jasmine.SpyObj<CrossReferenceService>;
    crossReferenceService.crossReference.and.returnValue(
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
    expect(component.isInvalid()).toBeFalse();
    expect(component.isSame()).toBeFalse();
  });

  describe('submit', () => {
    it('should display error when invalid tracking number is entered ', () => {
      component.crossReferenceForm.get(FORM_CONTROLS.OLD)?.setValue('12345678');
      component.crossReferenceForm
        .get(FORM_CONTROLS.NEW)
        ?.setValue('123456789');
      crossReferenceService.crossReference.and.returnValue(
        of({
          status: 'failed',
          code: 200,
          message: 'Something went wrong"',
        }),
      );
      component.submit();
      expect(component.isInvalid()).toBeTrue();
    });
    it('should display error when same tracking number is entered ', () => {
      component.crossReferenceForm.get(FORM_CONTROLS.OLD)?.setValue('12345678');
      component.crossReferenceForm.get(FORM_CONTROLS.NEW)?.setValue('12345678');
      component.submit();
      expect(component.isSame()).toBeTrue();
    });
    it('should check form submitted when valid tracking number is entered ', () => {
      component.crossReferenceForm
        .get(FORM_CONTROLS.OLD)
        ?.setValue('1Z1801890120203966');
      component.crossReferenceForm
        .get(FORM_CONTROLS.NEW)
        ?.setValue('1Z1801890120203947');

      component.submit();
      expect(component.isFormSubmitted).toBeFalse();
    });
  });
});
