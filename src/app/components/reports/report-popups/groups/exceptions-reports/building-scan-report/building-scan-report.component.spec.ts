import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_ROUTES } from 'src/app/components/reports/reports.constants';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import { ExceptionsReportsService } from 'src/app/core/services/reports/exceptions/exceptions-reports.service';
import {
  mockBuildingScanExportReport,
  mockBuildingScanExportRoutes,
} from 'src/app/core/services/reports/exceptions/exceptions-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BuildingScanReportComponent } from './building-scan-report.component';

describe('BuildingScanReportComponent', () => {
  let component: BuildingScanReportComponent;
  let fixture: ComponentFixture<BuildingScanReportComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = null;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let exceptionsReportsService: jasmine.SpyObj<ExceptionsReportsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BuildingScanReportComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: ExceptionsReportsService,
          useValue: jasmine.createSpyObj(ExceptionsReportsService, [
            'getBuildingScanExportRoutes',
            'getBuildingScanExportReport',
          ]),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'getFormattedDate',
            'updateBannerType',
            'openExitModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuildingScanReportComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    exceptionsReportsService = TestBed.inject(
      ExceptionsReportsService,
    ) as jasmine.SpyObj<ExceptionsReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    exceptionsReportsService.getBuildingScanExportRoutes.and.returnValue(
      of({
        response: mockBuildingScanExportRoutes.response,
      }),
    );
    exceptionsReportsService.getBuildingScanExportReport.and.returnValue(
      of({
        response: mockBuildingScanExportReport.response,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize form if no data is passed in to modal', () => {
      component.ngOnInit();
      const dateValue = (
        component.buildingScanForm.get('date')?.value as Date
      ).getDate();
      expect(dateValue).toEqual(new Date().getDate());
      expect(component.buildingScanForm.get('routes')?.value).toBe(
        MOCK_ROUTES[0],
      );
    });

    it('should correctly set min and max date values', () => {
      const currDate = new Date();
      component.minDate = new Date();
      component.maxDate = new Date();
      component.currDate = new Date();
      component.ngOnInit();

      expect(component.currDate.getDate()).toEqual(currDate.getDate());
      expect(component.minDate.getDate()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() - 30,
        ).getDate(),
      );
      expect(component.maxDate.getDate()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() + 14,
        ).getDate(),
      );
    });
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  xdescribe('getReport', () => {
    it('should submit the form and export CSV file', () => {
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should submit the form and show no data banner when API return empty data', () => {
      exceptionsReportsService.getBuildingScanExportReport.and.returnValue(
        of({
          response: {
            ...mockBuildingScanExportReport.response,
            buildingScanExport: [],
          },
        }),
      );
      component.getReport();
      expect(
        exceptionsReportsService.getBuildingScanExportReport,
      ).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
