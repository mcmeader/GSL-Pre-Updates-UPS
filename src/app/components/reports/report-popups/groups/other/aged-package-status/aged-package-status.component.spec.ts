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
import { MOCK_ROUTES } from 'src/app/components/reports/reports.constants';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import {
  mockAgedPackageRoutes,
  mockAgedPackageStatusReport,
} from 'src/app/core/services/reports/other/other-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { AgedPackageStatusComponent } from './aged-package-status.component';

describe('AgedPackageStatusComponent', () => {
  let component: AgedPackageStatusComponent;
  let fixture: ComponentFixture<AgedPackageStatusComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    route: new FormControl(MOCK_ROUTES[0]),
    reportFormat: new FormControl(Options.CSV),
  });
  let otherReportsService: jasmine.SpyObj<OtherReportsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AgedPackageStatusComponent],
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
          provide: OtherReportsService,
          useValue: jasmine.createSpyObj(OtherReportsService, [
            'getAgedPackageRoutes',
            'getAgedPackageReport',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'exportExcel',
            'getFormattedDate',
            'openExitModal',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(AgedPackageStatusComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    otherReportsService = TestBed.inject(
      OtherReportsService,
    ) as jasmine.SpyObj<OtherReportsService>;
    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    otherReportsService.getAgedPackageRoutes.and.returnValue(
      of({
        response: {
          ...mockAgedPackageRoutes,
        },
      }),
    );
    otherReportsService.getAgedPackageReport.and.returnValue(
      of({
        response: {
          ...mockAgedPackageStatusReport.response,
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
      expect(component.agedPackageStatusForm.get('routes')?.value).toBe(
        MOCK_ROUTES[0],
      );
      expect(component.agedPackageStatusForm.get('reportFormat')?.value).toBe(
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

  describe('onAccept', () => {
    it('should remove `all` value from drop down values and close this modal', fakeAsync(() => {
      component.onAccept();
      tick(1000);
      expect(mockDialogRef.close).toHaveBeenCalled();
    }));
  });

  describe('radioChange', () => {
    it('should update form with new radio buton value', () => {
      component.agedPackageStatusForm.get('reportFormat')?.setValue('');
      component.radioChange(Options.CSV);
      expect(
        component.agedPackageStatusForm.get('reportFormat')?.value,
      ).toEqual(Options.CSV);
    });
  });

  describe('getReport', () => {
    it('should get Report and close this modal', () => {
      component.agedPackageStatusForm
        .get('reportFormat')
        ?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
