import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { MOCK_ROUTES } from 'src/app/components/reports/reports.constants';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { LoadDiscrepancyReport } from 'src/app/core/models/reports/reports.model';
import { OnRoadOperationsService } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { LoadDiscrepenancyReportComponent } from './load-discepenancy-report.component';
import {
  PDF_REPORT,
  REPORT_FILE_NAME,
} from './load-discrepenancy-reports.constants';

describe('LoadDiscrepenancyReportComponent', () => {
  let component: LoadDiscrepenancyReportComponent;
  let fixture: ComponentFixture<LoadDiscrepenancyReportComponent>;
  let onRoadServiceSpy: jasmine.SpyObj<OnRoadOperationsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let reportUtilSpy: jasmine.SpyObj<ReportsUtils>;
  let dialogRefSpy: jasmine.SpyObj<
    MatDialogRef<LoadDiscrepenancyReportComponent>
  >;

  const formInput = new FormGroup({
    fromDate: new FormControl(new Date()),
    toDate: new FormControl(new Date()),
    routes: new FormControl(MOCK_ROUTES[0]),
    reportFormat: new FormControl(Options.CSV),
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LoadDiscrepenancyReportComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(
            MatDialogRef<LoadDiscrepenancyReportComponent>,
            ['close'],
          ),
        },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: OnRoadOperationsService,
          useValue: jasmine.createSpyObj(OnRoadOperationsService, [
            'getLoadDiscrepancyRoutes',
            'getLoadDiscrepancyReport',
          ]),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, [
            'exportCSVReport',
            'exportPdfReport',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'getFormattedDate',
            'openExitModal',
            'updateBannerType',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    onRoadServiceSpy = TestBed.inject(
      OnRoadOperationsService,
    ) as jasmine.SpyObj<OnRoadOperationsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    onRoadServiceSpy.getLoadDiscrepancyRoutes.and.returnValue(
      of({
        response: {
          loadDiscrepancyRoutes: [],
        },
      }),
    );
    onRoadServiceSpy.getLoadDiscrepancyReport.and.returnValue(of());
    reportUtilSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;

    dialogRefSpy = TestBed.inject(
      MatDialogRef<LoadDiscrepenancyReportComponent>,
    ) as jasmine.SpyObj<MatDialogRef<LoadDiscrepenancyReportComponent>>;

    fixture = TestBed.createComponent(LoadDiscrepenancyReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should init form', () => {
      component.ngOnInit();
      expect(component.loadDiscrepenancyReportForm).toBeTruthy();
    });
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.clickExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.loadDiscrepenancyReportForm
        .get('reportFormat')
        ?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(
        component.loadDiscrepenancyReportForm.get('reportFormat')?.value,
      ).toBe(Options.PDF);
    });
  });

  describe('getReport', () => {
    it('should generate CSV report when data exists and format is CSV', fakeAsync(() => {
      const mockResponse = {
        response: {
          loadDiscrepancy: [{ id: 1, desc: 'Test' }],
          groupCode: 'GRP1',
          loop: 'LOOP1',
          reportDate: '01-05-2024',
        },
      } as unknown as LoadDiscrepancyReport;

      commonUtilSpy.getFormattedDate.and.returnValue('formatted-date');
      onRoadServiceSpy.getLoadDiscrepancyReport.and.returnValue(
        of(mockResponse),
      );

      component.loadDiscrepenancyReportForm
        .get('reportFormat')
        ?.setValue(Options.CSV);

      component.getReport();

      tick();

      expect(reportUtilSpy.exportCSVReport).toHaveBeenCalled();
      expect(dialogRefSpy.close).toHaveBeenCalled();
      expect(commonUtilSpy.updateBannerType).not.toHaveBeenCalled();
    }));

    it('should generate PDF report when data exists and format is PDF', fakeAsync(() => {
      const mockResponse = {
        response: {
          loadDiscrepancy: [{ id: 1 }],
          groupCode: 'GRP1',
          loop: 'LOOP1',
          reportDate: '01-05-2024',
        },
      } as unknown as LoadDiscrepancyReport;

      component.loadDiscrepenancyReportForm
        .get('reportFormat')
        ?.setValue(Options.PDF);

      commonUtilSpy.getFormattedDate.and.returnValue('formatted-date');
      onRoadServiceSpy.getLoadDiscrepancyReport.and.returnValue(
        of(mockResponse),
      );

      component.getReport();

      tick();
      tick();

      expect(reportUtilSpy.exportPdfReport).toHaveBeenCalledWith(
        '<table _ngcontent-a-c1511395419="" aria-hidden="true" style="table-layout: fixed; width: 780px; text-align: left;"><tr _ngcontent-a-c1511395419="" style="width: 780px; text-align: left;"><td _ngcontent-a-c1511395419="">Group: </td><td _ngcontent-a-c1511395419=""> Loop:  </td><td _ngcontent-a-c1511395419="">  </td></tr></table><!--ng-container-->',
        PDF_REPORT.NAME,
        REPORT_FILE_NAME,
      );
      expect(dialogRefSpy.close).toHaveBeenCalled();
    }));

    it('should show NO_DATA_AVAILABLE banner when response contains no discrepancy data', fakeAsync(() => {
      const mockResponse = {
        response: { loadDiscrepancy: [] },
      } as unknown as LoadDiscrepancyReport;

      commonUtilSpy.getFormattedDate.and.returnValue('formatted-date');
      onRoadServiceSpy.getLoadDiscrepancyReport.and.returnValue(
        of(mockResponse),
      );

      component.getReport();
      tick();

      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.NO_DATA_AVAILABLE,
      );
      expect(dialogRefSpy.close).toHaveBeenCalled();
      expect(reportUtilSpy.exportCSVReport).not.toHaveBeenCalled();
      expect(reportUtilSpy.exportPdfReport).not.toHaveBeenCalled();
    }));

    it('should always call dialogRef.close()', fakeAsync(() => {
      const mockResponse = {
        response: { loadDiscrepancyRoutes: [] },
      } as unknown as LoadDiscrepancyReport;

      commonUtilSpy.getFormattedDate.and.returnValue('formatted-date');
      onRoadServiceSpy.getLoadDiscrepancyReport.and.returnValue(
        of(mockResponse),
      );

      component.getReport();
      tick();

      expect(dialogRefSpy.close).toHaveBeenCalled();
    }));
  });
});
