import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';

import { OutstandingComponent } from './outstanding.component';

import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CodsReportsService } from 'src/app/core/services/reports/cod/cod-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { FILE_NAME, OUTSTANDING_PDF_REPORT } from './outstanding.constant';

class MockUserService {
  getCurrentUser$ = jasmine
    .createSpy('getCurrentUser$')
    .and.returnValue(of({ location: 'LOC1' }));
}

class MockCodsReportsService {
  getCODOutstandingReport = jasmine
    .createSpy('getCODOutstandingReport')
    .and.returnValue(
      of({
        response: {
          location: 'LOC1',
          turninDate: '01-31-2026',
          TotalExpectedCOD: '123.45',
          TotalTurnedInCOD: '100.00',
          CODCollectedCleared: [], // tests will override when needed
        },
      }),
    );
}

class MockCommonUtils {
  openExitModal = jasmine.createSpy('openExitModal');
  updateBannerType = jasmine.createSpy('updateBannerType');
  getFormattedDate = jasmine
    .createSpy('getFormattedDate')
    .and.returnValue('2026-01-30');
}

class MockReportsUtils {
  exportCSVReport = jasmine.createSpy('exportCSVReport');
  exportPdfReport = jasmine.createSpy('exportPdfReport');
}

class MockMatDialogRef<T = any> {
  close = jasmine.createSpy('close');
}

describe('OutstandingComponent', () => {
  let fixture: ComponentFixture<OutstandingComponent>;
  let component: OutstandingComponent;

  let userService: MockUserService;
  let reportsService: MockCodsReportsService;
  let commonUtils: MockCommonUtils;
  let reportsUtils: MockReportsUtils;
  let dialogRef: MockMatDialogRef;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OutstandingComponent], // component is not standalone
      imports: [ReactiveFormsModule],
      providers: [
        FormBuilder,
        { provide: MAT_DIALOG_DATA, useValue: {} }, // minimal dialog data
        { provide: MatDialogRef, useClass: MockMatDialogRef },

        // Use normal (class) tokens for DI
        { provide: UserService, useClass: MockUserService },
        { provide: CodsReportsService, useClass: MockCodsReportsService },
        { provide: CommonUtils, useClass: MockCommonUtils },
        { provide: ReportsUtils, useClass: MockReportsUtils },
      ],
      // Avoid template explosion from unknown child components/directives
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();

    fixture = TestBed.createComponent(OutstandingComponent);
    component = fixture.componentInstance;

    // Get injected mocks
    userService = TestBed.inject(UserService) as unknown as MockUserService;
    reportsService = TestBed.inject(
      CodsReportsService,
    ) as unknown as MockCodsReportsService;
    commonUtils = TestBed.inject(CommonUtils) as unknown as MockCommonUtils;
    reportsUtils = TestBed.inject(ReportsUtils) as unknown as MockReportsUtils;
    dialogRef = TestBed.inject(MatDialogRef) as unknown as MockMatDialogRef;

    fixture.detectChanges(); // runs ngOnInit
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('initializes dates and form defaults', () => {
      expect(component.currDate instanceof Date).toBeTrue();
      expect(component.minDate instanceof Date).toBeTrue();
      expect(component.customMaxDate instanceof Date).toBeTrue();
      expect(component.toDate instanceof Date).toBeTrue();

      expect(component.outstandingReportForm).toBeTruthy();
      const { fromDate, toDate, reportFormat } =
        component.outstandingReportForm.value;
      expect(reportFormat).toBe(Options.PDF);
      expect(fromDate).toEqual(component.toDate);
      expect(toDate).toEqual(component.toDate);
    });
  });

  describe('radioChange', () => {
    it('updates reportFormat control', () => {
      component.radioChange(Options.CSV);
      expect(component.outstandingReportForm.get('reportFormat')?.value).toBe(
        Options.CSV,
      );

      component.radioChange(Options.PDF);
      expect(component.outstandingReportForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('clickExit', () => {
    it('calls openExitModal with dirty=true/false', () => {
      component.outstandingReportForm.markAsDirty();
      component.clickExit();
      expect(commonUtils.openExitModal).toHaveBeenCalledWith(true);

      component.outstandingReportForm.markAsPristine();
      component.clickExit();
      expect(commonUtils.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getReport', () => {
    function stubPdfContainer(html = '<div>pdf-content</div>') {
      // mock the ViewChild to provide HTML for exportPdfReport
      (component as any).pdfContainer = {
        element: { nativeElement: { innerHTML: html } },
      };
    }

    it('exports CSV when reportFormat=CSV and data present; then closes dialog', fakeAsync(() => {
      component.outstandingReportForm
        .get('reportFormat')
        ?.setValue(Options.CSV);

      const response = {
        response: {
          location: 'LOC1',
          turninDate: '01-31-2026',
          TotalExpectedCOD: '123.45',
          TotalTurnedInCOD: '100.00',
          CODCollectedCleared: [
            {
              Driver: '',
              Loop: '',
              TrackingNumber: '',
              Customer: '',
              City: '',
              Expected: '',
              'CA/CH/C': '',
              'D/P': '',
              TurnedIn: '',
              Comments: '',
              Date: '',
              LocationCode: '',
            },
          ],
        },
      };
      reportsService.getCODOutstandingReport.and.returnValue(
        of(response as any),
      );

      component.getReport();
      tick(); // flush observable synchronously

      expect(reportsUtils.exportCSVReport).toHaveBeenCalled();
      const [rows, fileName, header, footer] =
        reportsUtils.exportCSVReport.calls.mostRecent().args;

      expect(rows).toEqual(response.response.CODCollectedCleared);
      expect(fileName).toBe(FILE_NAME);
      expect(Array.isArray(header)).toBeTrue();
      expect(header.length).toBe(2); // two header rows as per component
      expect(Array.isArray(footer)).toBeTrue();
      expect(footer.length).toBe(3); // three footer rows as per component

      expect(dialogRef.close).toHaveBeenCalled();
      expect(commonUtils.updateBannerType).not.toHaveBeenCalled();
    }));

    it('exports PDF when reportFormat=PDF and data present; then closes dialog', fakeAsync(() => {
      component.outstandingReportForm
        .get('reportFormat')
        ?.setValue(Options.PDF);
      stubPdfContainer('<section>print-me</section>');

      const response = {
        response: {
          location: 'LOC1',
          turninDate: '01-31-2026',
          TotalExpectedCOD: '123.45',
          TotalTurnedInCOD: '100.00',
          CODCollectedCleared: [{ x: 1 }],
        },
      };
      reportsService.getCODOutstandingReport.and.returnValue(
        of(response as any),
      );

      component.getReport();
      tick(); // flush RxJS chain
      tick(); // flush setTimeout(0) inside PDF path

      expect(reportsUtils.exportPdfReport).toHaveBeenCalled();
      const [content, pdfName, fileName] =
        reportsUtils.exportPdfReport.calls.mostRecent().args;
      expect(content).toContain('print-me');
      expect(pdfName).toBe(OUTSTANDING_PDF_REPORT.NAME);
      expect(fileName).toBe(FILE_NAME);

      expect(dialogRef.close).toHaveBeenCalled();
      expect(commonUtils.updateBannerType).not.toHaveBeenCalled();
    }));

    it('shows NO_DATA_AVAILABLE when no rows; closes dialog', fakeAsync(() => {
      reportsService.getCODOutstandingReport.and.returnValue(
        of({
          response: {
            location: 'LOC1',
            turninDate: '01-31-2026',
            TotalExpectedCOD: '0',
            TotalTurnedInCOD: '0',
            CODCollectedCleared: [],
          },
        } as any),
      );

      component.getReport();
      tick();

      expect(commonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.NO_DATA_AVAILABLE,
      );
      expect(dialogRef.close).toHaveBeenCalled();

      expect(reportsUtils.exportCSVReport).not.toHaveBeenCalled();
      expect(reportsUtils.exportPdfReport).not.toHaveBeenCalled();
    }));
  });
});
