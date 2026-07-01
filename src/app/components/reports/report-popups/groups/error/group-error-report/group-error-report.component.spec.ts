import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { FormBuilder } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';
import { ErrorReportsService } from 'src/app/core/services/reports/error/error-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';

import { GroupErrorReportComponent } from './group-error-report.component';

describe('GroupErrorReportComponent', () => {
  let component: GroupErrorReportComponent;
  let fixture: ComponentFixture<GroupErrorReportComponent>;

  const expectSameDate = (actual: Date, expected: Date) => {
    expect(actual.getFullYear()).toBe(expected.getFullYear());
    expect(actual.getMonth()).toBe(expected.getMonth());
    expect(actual.getDate()).toBe(expected.getDate());
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupErrorReportComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'openExitModal',
            'getFormattedDate',
            'updateBannerType',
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
          provide: ErrorReportsService,
          useValue: jasmine.createSpyObj(ErrorReportsService, [
            'getGroupErrorReport',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(GroupErrorReportComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize minDate to 7 days before current date', () => {
    const expectedMinDate = new Date(
      component.currDate.getFullYear(),
      component.currDate.getMonth(),
      component.currDate.getDate() - 7,
    );

    expectSameDate(component.minDate, expectedMinDate);
  });

  it('should initialize form fromDate and toDate to today', () => {
    const fromDate = component.groupErrorReportForm.get('fromDate')?.value;
    const toDate = component.groupErrorReportForm.get('toDate')?.value;

    expectSameDate(fromDate, component.toDate);
    expectSameDate(toDate, component.toDate);
    expectSameDate(component.customMaxDate, component.currDate);
  });
});
