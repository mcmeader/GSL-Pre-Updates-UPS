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

import { IdoReportsService } from 'src/app/core/services/reports/ido/ido-reports.service';
import { mockGroupEdwSummaryReportResponse } from 'src/app/core/services/reports/ido/ido-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { GroupEdwComponent } from './group-edw.component';

describe('GroupEdwComponent', () => {
  let component: GroupEdwComponent;
  let fixture: ComponentFixture<GroupEdwComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    date: new FormControl(new Date()),
    reportFormat: new FormControl(Options.CSV),
  });

  let idoReportsService: jasmine.SpyObj<IdoReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupEdwComponent],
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
          provide: IdoReportsService,
          useValue: jasmine.createSpyObj(IdoReportsService, [
            'getGroupEdwSummaryReport',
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
            'exportExcel',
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
    fixture = TestBed.createComponent(GroupEdwComponent);
    component = fixture.componentInstance;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    idoReportsService = TestBed.inject(
      IdoReportsService,
    ) as jasmine.SpyObj<IdoReportsService>;
    idoReportsService.getGroupEdwSummaryReport.and.returnValue(
      of({
        ...mockGroupEdwSummaryReportResponse,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.groupEdwForm).toBeTruthy();
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.groupEdwForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.groupEdwForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  xdescribe('getReport', () => {
    it('should get Report and close this modal', () => {
      component.groupEdwForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should submit the form and export CSV file', () => {
      component.groupEdwForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should submit the form and export PDF file', fakeAsync(() => {
      component.groupEdwForm.get('reportFormat')?.setValue(Options.PDF);
      component.getReport();
      tick(0);
      expect(reportsUtilsSpy.exportPdfReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    }));

    it('should submit the form and show no data banner when API return empty data', () => {
      idoReportsService.getGroupEdwSummaryReport.and.returnValue(
        of({
          response: {
            ...mockGroupEdwSummaryReportResponse.response,
            locationEDWSummary: [],
          },
        }),
      );
      component.getReport();
      expect(idoReportsService.getGroupEdwSummaryReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
