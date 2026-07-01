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
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { CollectedComponent } from '../collected/collected.component';
import { ReconcileReportComponent } from './reconcile-report.component';
import {
  MOCK_RECONCILE_REPORTS,
  MOCK_RECONCILE_ROUTES,
} from './reconcile-report.constants';

describe('ReconcileReportComponent', () => {
  let component: ReconcileReportComponent;
  let fixture: ComponentFixture<ReconcileReportComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef<CollectedComponent>, [
    'close',
  ]);

  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let codsReportsServiceSpy: jasmine.SpyObj<CodsReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  const formInput = new FormGroup({
    fromDate: new FormControl(new Date()),
    toDate: new FormControl(new Date()),
    routes: new FormControl(''),
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReconcileReportComponent],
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
            'getReconcileRoutes',
            'getCODReconcileReport',
          ]),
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
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReconcileReportComponent);
    component = fixture.componentInstance;

    codsReportsServiceSpy = TestBed.inject(
      CodsReportsService,
    ) as jasmine.SpyObj<CodsReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    codsReportsServiceSpy.getReconcileRoutes.and.returnValue(
      of({
        response: {
          CODReconcileRoutes: MOCK_RECONCILE_ROUTES,
        },
      }),
    );

    codsReportsServiceSpy.getCODReconcileReport.and.returnValue(
      of({
        response: {
          ...MOCK_RECONCILE_REPORTS,
        },
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.reconcileReportForm).toBeTruthy();
  });

  describe('getRouteList', () => {
    it('should get route list', () => {
      component.getRouteList(MOCK_USER.location);
      expect(codsReportsServiceSpy.getReconcileRoutes).toHaveBeenCalledWith(
        'NJPAR1',
      );

      expect(component.routes).toBeTruthy();
    });
  });

  xdescribe('getReport', () => {
    it('should submit the form', () => {
      component.getReport();
      expect(codsReportsServiceSpy.getCODReconcileReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.clickExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });
});
