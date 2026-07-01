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
import { IdoReportsService } from 'src/app/core/services/reports/ido/ido-reports.service';
import { mockLocationEdwSummaryReportResponse } from 'src/app/core/services/reports/ido/ido-reports.service.spec';
import { OnRoadOperationsService } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service';
import { mockDriverLoadRoutes } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { LocationEdwComponent } from './location-edw.component';

describe('LocationEdwComponent', () => {
  let component: LocationEdwComponent;
  let fixture: ComponentFixture<LocationEdwComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    date: new FormControl(new Date()),
    reportFormat: new FormControl(Options.CSV),
  });
  let idoReportsService: jasmine.SpyObj<IdoReportsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let onRoadServiceSpy: jasmine.SpyObj<OnRoadOperationsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationEdwComponent],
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
            'getLocationEdwSummaryReport',
          ]),
        },
        {
          provide: OnRoadOperationsService,
          useValue: jasmine.createSpyObj(OnRoadOperationsService, [
            'getDriverLoadRoutes',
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
    fixture = TestBed.createComponent(LocationEdwComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    onRoadServiceSpy = TestBed.inject(
      OnRoadOperationsService,
    ) as jasmine.SpyObj<OnRoadOperationsService>;
    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    onRoadServiceSpy.getDriverLoadRoutes.and.returnValue(
      of({
        response: {
          dLRoutes: mockDriverLoadRoutes,
        },
      }),
    );
    idoReportsService = TestBed.inject(
      IdoReportsService,
    ) as jasmine.SpyObj<IdoReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    idoReportsService.getLocationEdwSummaryReport.and.returnValue(
      of({
        ...mockLocationEdwSummaryReportResponse,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.locationEdwForm).toBeTruthy();
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();

      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.locationEdwForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.locationEdwForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('getReport', () => {
    it('should get Report and close this modal', () => {
      component.locationEdwForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
    it('should submit the form and export CSV file', () => {
      component.locationEdwForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
    it('should submit the form and export PDF file', fakeAsync(() => {
      component.locationEdwForm.get('reportFormat')?.setValue(Options.PDF);
      component.getReport();
      tick(0);
      expect(reportsUtilsSpy.exportPdfReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    }));
    it('should submit the form and show no data banner when API return empty data', () => {
      idoReportsService.getLocationEdwSummaryReport.and.returnValue(
        of({
          response: {
            ...mockLocationEdwSummaryReportResponse.response,
            locationEDWSummary: [],
          },
        }),
      );
      component.getReport();
      expect(idoReportsService.getLocationEdwSummaryReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
