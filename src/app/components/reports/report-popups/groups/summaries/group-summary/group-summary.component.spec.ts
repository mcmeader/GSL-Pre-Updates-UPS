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
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import { SummaryReportsService } from 'src/app/core/services/reports/summary/summary-reports.service';
import { mockGroupSummaryResponse } from 'src/app/core/services/reports/summary/summary-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { GroupSummaryComponent } from './group-summary.component';

describe('GroupSummaryComponent', () => {
  let component: GroupSummaryComponent;
  let fixture: ComponentFixture<GroupSummaryComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    date: new FormControl(new Date()),
    reportFormat: new FormControl(Options.CSV),
  });
  let summaryReportsServiceSpy: jasmine.SpyObj<SummaryReportsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupSummaryComponent],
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
          provide: SummaryReportsService,
          useValue: jasmine.createSpyObj(MatDialog, ['getGroupSummaryReport']),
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
    fixture = TestBed.createComponent(GroupSummaryComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    summaryReportsServiceSpy = TestBed.inject(
      SummaryReportsService,
    ) as jasmine.SpyObj<SummaryReportsService>;

    summaryReportsServiceSpy.getGroupSummaryReport.and.returnValue(
      of({
        ...mockGroupSummaryResponse,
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
      expect(component.groupSummaryForm.get('date')?.value).toBe(
        component.currDate,
      );
      expect(component.groupSummaryForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.groupSummaryForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.groupSummaryForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  xdescribe('getReport', () => {
    it('should get Report and close this modal', () => {
      component.groupSummaryForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should submit the form and export CSV file', () => {
      component.groupSummaryForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should submit the form and export PDF file', fakeAsync(() => {
      component.groupSummaryForm.get('reportFormat')?.setValue(Options.PDF);
      component.getReport();
      tick(0);
      expect(reportsUtilsSpy.exportPdfReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    }));
    it('should submit the form and show no data banner when API return empty data', () => {
      summaryReportsServiceSpy.getGroupSummaryReport.and.returnValue(
        of({
          response: {
            ...mockGroupSummaryResponse.response,
            groupSummary: [],
          },
        }),
      );
      component.getReport();
      expect(summaryReportsServiceSpy.getGroupSummaryReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
