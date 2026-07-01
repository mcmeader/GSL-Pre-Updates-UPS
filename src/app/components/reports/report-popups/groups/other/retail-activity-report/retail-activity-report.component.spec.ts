import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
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

import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import { mockRetailActivityReport } from 'src/app/core/services/reports/other/other-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { RetailActivityReportComponent } from './retail-activity-report.component';

describe('RetailActivityReportComponent', () => {
  let component: RetailActivityReportComponent;
  let fixture: ComponentFixture<RetailActivityReportComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    date: new FormControl(new Date()),
  });
  let otherReportsServiceSpy: jasmine.SpyObj<OtherReportsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RetailActivityReportComponent],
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
          provide: OtherReportsService,
          useValue: jasmine.createSpyObj(MatDialog, [
            'getRetailActivityReport',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'getFormattedDate',
            'openExitModal',
          ]),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['exportPdfReport']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RetailActivityReportComponent);
    component = fixture.componentInstance;

    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    otherReportsServiceSpy = TestBed.inject(
      OtherReportsService,
    ) as jasmine.SpyObj<OtherReportsService>;

    otherReportsServiceSpy.getRetailActivityReport.and.returnValue(
      of({
        response: {
          ...mockRetailActivityReport,
        },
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
      expect(component.retailActivityForm.get('date')?.value.getDay()).toEqual(
        new Date().getDay(),
      );
    });

    it('should correctly set min and max date values', () => {
      const currDate = new Date();
      component.minDate = new Date(0);
      component.maxDate = new Date(0);
      component.currDate = new Date(0);
      component.ngOnInit();
      expect(component.currDate).toEqual(currDate);
      expect(component.minDate.getDay()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() - 30,
        ).getDay(),
      );
      expect(component.maxDate.getDay()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() + 14,
        ).getDay(),
      );
    });
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  xdescribe('onAccept', () => {
    it('should remove `all` value from drop down values and close this modal', fakeAsync(() => {
      component.getReport();
      tick(0);
      expect(reportsUtilsSpy.exportPdfReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    }));
  });
});
