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
import { IdoReportsService } from 'src/app/core/services/reports/ido/ido-reports.service';
import { mockGroupForecastResponse } from 'src/app/core/services/reports/ido/ido-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { GroupForecastComponent } from './group-forecast.component';

describe('GroupForecastComponent', () => {
  let component: GroupForecastComponent;
  let fixture: ComponentFixture<GroupForecastComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<GroupForecastComponent>,
    ['close'],
  );
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const formInput = new FormGroup({
    date: new FormControl(new Date()),
  });
  let idoReportsService: jasmine.SpyObj<IdoReportsService>;
  let userService: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupForecastComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'getFormattedDate',
            'openExitModal',
          ]),
        },
        {
          provide: IdoReportsService,
          useValue: jasmine.createSpyObj(IdoReportsService, [
            'getGroupForecastReport',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupForecastComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userService.getCurrentUser$.and.returnValue(of(MOCK_USER));
    idoReportsService = TestBed.inject(
      IdoReportsService,
    ) as jasmine.SpyObj<IdoReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    idoReportsService.getGroupForecastReport.and.returnValue(
      of({
        ...mockGroupForecastResponse,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.groupForecastForm).toBeTruthy();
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
      expect(idoReportsService.getGroupForecastReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
