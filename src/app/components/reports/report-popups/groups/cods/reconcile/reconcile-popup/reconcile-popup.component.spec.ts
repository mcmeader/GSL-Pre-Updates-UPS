import { DatePipe } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  FormBuilder,
  FormControl,
  FormGroup,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { CodsReportsService } from 'src/app/core/services/reports/cod/cod-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReconcilePopupComponent } from './reconcile-popup.component';
import {
  COD_RECONCILE_MOCK_DATE,
  MOCK_EDIT_COD_RECONCILE_RESPONSE,
} from './reconcile-popup.constants';

describe('ReconcilePopupComponent', () => {
  let component: ReconcilePopupComponent;
  let fixture: ComponentFixture<ReconcilePopupComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<ReconcilePopupComponent>,
    ['close'],
  );
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  let codsReportsServiceSpy: jasmine.SpyObj<CodsReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReconcilePopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        DatePipe,
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: COD_RECONCILE_MOCK_DATE },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: CodsReportsService,
          useValue: jasmine.createSpyObj(CodsReportsService, [
            'editCodReconcile',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openExitModal']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReconcilePopupComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    (commonUtilSpy as any).updateBannerType =
      jasmine.createSpy('updateBannerType');

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    codsReportsServiceSpy = TestBed.inject(
      CodsReportsService,
    ) as jasmine.SpyObj<CodsReportsService>;
    codsReportsServiceSpy.editCodReconcile.and.returnValue(
      of({
        ...MOCK_EDIT_COD_RECONCILE_RESPONSE,
      }),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onExit', () => {
    it('should close the popup when attempted to close', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('onSubmit', () => {
    it('should submit the rows for turned in reconciles', () => {
      component.onSubmit();
      expect(codsReportsServiceSpy.editCodReconcile).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });

  describe('downloadCSV', () => {
    let reportUtilsSpy: { exportCSVReport: jasmine.Spy };

    beforeEach(() => {
      reportUtilsSpy = jasmine.createSpyObj('ReportUtils', ['exportCSVReport']);
      (component as any).reportUtils = reportUtilsSpy;
    });

    it('should show NO_DATA_AVAILABLE banner and not export when data is empty or invalid', () => {
      // Case 1: empty array
      (component as any).data = [];
      component.downloadCSV();
      expect((commonUtilSpy as any).updateBannerType).toHaveBeenCalledTimes(1);
      expect(reportUtilsSpy.exportCSVReport).not.toHaveBeenCalled();

      // Reset spies
      (commonUtilSpy as any).updateBannerType.calls.reset();

      // Case 2: not an array
      (component as any).data = null as any;
      component.downloadCSV();
      expect((commonUtilSpy as any).updateBannerType).toHaveBeenCalledTimes(1);
      expect(reportUtilsSpy.exportCSVReport).not.toHaveBeenCalled();
    });

    it('should export CSV with correct headers, filename, dummy header, footer and projected rows', () => {
      const mockRows: any[] = [
        {
          stopDate: '2025-10-01',
          loop: 'L1',
          trackingNo: 'TRK123',
          shipper: 'ACME',
          pmntAmount: 25.5,
          pmntType: 'CASH',
          stopType: 'DEL',
        },
        {
          stopDate: null,
          loop: undefined,
          trackingNo: 'TRK999',
          shipper: null,
          pmntAmount: null,
          pmntType: undefined,
          stopType: '',
        },
      ];

      (component as any).data = mockRows;

      component.downloadCSV();

      expect(reportUtilsSpy.exportCSVReport).toHaveBeenCalledTimes(1);

      const call = reportUtilsSpy.exportCSVReport.calls.mostRecent();
      const [projectedRows, fileName, dummyHeader, customFooter, headings] =
        call.args;

      expect(fileName).toBe('cod-reconcile');

      expect(Array.isArray(dummyHeader)).toBeTrue();
      expect(dummyHeader.length).toBe(1);
      expect(Array.isArray(dummyHeader[0])).toBeTrue();

      expect(customFooter).toBeNull();

      const EXPECTED_HEADINGS = [
        'Stop Date',
        'Loop',
        'Tracking Number',
        'Shipper',
        'Pay Amt',
        'Pay Type',
        'Stop Type',
      ];
      expect(headings).toEqual(EXPECTED_HEADINGS);

      expect(projectedRows.length).toBe(2);

      expect(projectedRows[0]).toEqual({
        'Stop Date': '2025-10-01',
        Loop: 'L1',
        'Tracking Number': 'TRK123',
        Shipper: 'ACME',
        'Pay Amt': '25.5',
        'Pay Type': 'CASH',
        'Stop Type': 'DEL',
      });

      expect(projectedRows[1]).toEqual({
        'Stop Date': '',
        Loop: '',
        'Tracking Number': 'TRK999',
        Shipper: '',
        'Pay Amt': '',
        'Pay Type': '',
        'Stop Type': '',
      });

      expect((commonUtilSpy as any).updateBannerType).not.toHaveBeenCalled();
    });
  });

  describe('updateCheckbox', () => {
    beforeEach(() => {
      const row = new FormGroup({
        turnIn: new FormControl(false),
        codTurninAmount: new FormControl(''),
      });

      spyOnProperty(component as any, 'controls', 'get').and.returnValue([row]);
    });

    it('should add required validator when checkbox is unchecked, mark as touched/dirty, and toggle to checked', () => {
      const i = 0;
      const row = (component as any).controls[i] as FormGroup;
      const checkVal = row.get('turnIn') as FormControl;
      const amount = row.get('codTurninAmount') as FormControl;

      // Pre-assert initial state
      expect(checkVal.value).toBeFalse();
      expect(amount.hasError('required')).toBeFalse();

      component.updateCheckbox(i);

      // Adds required validator and updates validity
      expect(amount.hasError('required')).toBeTrue();

      // Checkbox is toggled from false -> true
      expect(checkVal.value).toBeTrue();

      // Checkbox marked touched & dirty
      expect(checkVal.touched).toBeTrue();
      expect(checkVal.dirty).toBeTrue();
    });

    it('should remove required validator when checkbox is checked, mark as pristine/untouched, and toggle to unchecked', () => {
      const i = 0;
      const row = (component as any).controls[i] as FormGroup;
      const checkVal = row.get('turnIn') as FormControl;
      const amount = row.get('codTurninAmount') as FormControl;

      // Arrange state to simulate prior "checked" + required validator
      checkVal.setValue(true);
      amount.setValidators(Validators.required);
      amount.updateValueAndValidity();

      expect(checkVal.value).toBeTrue();
      expect(amount.hasError('required')).toBeTrue();

      component.updateCheckbox(i);

      // Required validator removed
      expect(amount.hasError('required')).toBeFalse();

      // Checkbox toggled true -> false
      expect(checkVal.value).toBeFalse();

      // Checkbox marked pristine & untouched
      expect(checkVal.pristine).toBeTrue();
      expect(checkVal.touched).toBeFalse();
    });

    it('should preserve typed value validity after toggling validators', () => {
      const i = 0;
      const row = (component as any).controls[i] as FormGroup;
      const checkVal = row.get('turnIn') as FormControl;
      const amount = row.get('codTurninAmount') as FormControl;

      amount.setValue('12.00');

      component.updateCheckbox(i);
      expect(checkVal.value).toBeTrue(); // now checked
      expect(amount.valid).toBeTrue(); // has value, so required passes

      component.updateCheckbox(i);
      expect(checkVal.value).toBeFalse(); // now unchecked again
      expect(amount.valid).toBeTrue(); // still valid without required
    });
  });

  describe('updateValidity', () => {
    beforeEach(() => {
      const row = new FormGroup({
        codTurninAmount: new FormControl('', Validators.required),
      });

      spyOnProperty(component as any, 'controls', 'get').and.returnValue([row]);
    });

    it('should mark control pristine & untouched when value is empty string', () => {
      const i = 0;
      const row = (component as any).controls[i] as FormGroup;
      const amount = row.get('codTurninAmount') as FormControl;

      // Simulate user interaction
      amount.markAsDirty();
      amount.markAsTouched();
      amount.setValue(''); // empty → triggers the branch

      component.updateValidity(i, 'codTurninAmount');

      // Expect reset of UI state
      expect(amount.pristine).toBeTrue();
      expect(amount.touched).toBeFalse();

      // Validity updated (still invalid due to required, but updated)
      amount.updateValueAndValidity();
      expect(amount.invalid).toBeTrue();
      expect(amount.hasError('required')).toBeTrue();
    });

    it('should NOT reset pristine/untouched when value is non-empty', () => {
      const i = 0;
      const row = (component as any).controls[i] as FormGroup;
      const amount = row.get('codTurninAmount') as FormControl;

      // Simulate user interaction with a typed value
      amount.markAsDirty();
      amount.markAsTouched();
      amount.setValue('10');

      component.updateValidity(i, 'codTurninAmount');

      // Should remain dirty/touched because length !== 0
      expect(amount.pristine).toBeFalse();
      expect(amount.touched).toBeTrue();
    });
  });
});
