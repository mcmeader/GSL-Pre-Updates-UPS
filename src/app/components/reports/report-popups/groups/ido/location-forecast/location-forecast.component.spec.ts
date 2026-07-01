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
import { mockLocationForecastReportResponse } from 'src/app/core/services/reports/ido/ido-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { LocationForecastComponent } from './location-forecast.component';

describe('LocationForecastComponent', () => {
  let component: LocationForecastComponent;
  let fixture: ComponentFixture<LocationForecastComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<LocationForecastComponent>,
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
      declarations: [LocationForecastComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: IdoReportsService,
          useValue: jasmine.createSpyObj(IdoReportsService, [
            'getLocationForecastReport',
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
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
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
    fixture = TestBed.createComponent(LocationForecastComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();

    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userService.getCurrentUser$.and.returnValue(of(MOCK_USER));

    idoReportsService = TestBed.inject(
      IdoReportsService,
    ) as jasmine.SpyObj<IdoReportsService>;
    idoReportsService.getLocationForecastReport.and.returnValue(
      of({
        response: mockLocationForecastReportResponse,
      }),
    );
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.locationForecastForm).toBeTruthy();
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.clickExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  xdescribe('getLocationForecastReport', () => {
    it('should LocationForecast Report', () => {
      component.getLocationForecastReport();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
