import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import { CodsReportsService } from 'src/app/core/services/reports/cod/cod-reports.service';
import { mockCODCollectedReport } from 'src/app/core/services/reports/cod/cod-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { CollectedComponent } from './collected.component';

describe('CollectedComponent', () => {
  let component: CollectedComponent;
  let fixture: ComponentFixture<CollectedComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef<CollectedComponent>, [
    'close',
  ]);
  let codsReportsServiceSpy: jasmine.SpyObj<CodsReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const formInput = new FormGroup({
    fromDate: new FormControl(new Date()),
    toDate: new FormControl(new Date()),
    reportFormat: new FormControl(Options.CSV),
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CollectedComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: CodsReportsService,
          useValue: jasmine.createSpyObj(CodsReportsService, [
            'getCODCollectedReport',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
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
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CollectedComponent);
    component = fixture.componentInstance;
    codsReportsServiceSpy = TestBed.inject(
      CodsReportsService,
    ) as jasmine.SpyObj<CodsReportsService>;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    codsReportsServiceSpy.getCODCollectedReport.and.returnValue(
      of({
        ...mockCODCollectedReport,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.collectedReportForm).toBeTruthy();
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.collectedReportForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.collectedReportForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.clickExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  xdescribe('getReport', () => {
    it('should submit the form', () => {
      component.getReport();
      expect(codsReportsServiceSpy.getCODCollectedReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
