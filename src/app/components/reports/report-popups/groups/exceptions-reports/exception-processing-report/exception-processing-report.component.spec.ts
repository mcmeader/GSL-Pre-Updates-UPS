import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { STATUS_OPTIONS } from 'src/app/components/shared/shared-constants';

import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { ExceptionsReportsService } from 'src/app/core/services/reports/exceptions/exceptions-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { ExceptionProcessingReportComponent } from './exception-processing-report.component';
import { REPORT_FILE_NAME } from './exception-processing-report.constants';

describe('ExceptionProcessingReportComponent', () => {
  let component: ExceptionProcessingReportComponent;
  let fixture: ComponentFixture<ExceptionProcessingReportComponent>;

  let mockDialogRef: jasmine.SpyObj<
    MatDialogRef<ExceptionProcessingReportComponent>
  >;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;
  let mockReportsUtils: jasmine.SpyObj<ReportsUtils>;
  let mockExceptionsReportsService: jasmine.SpyObj<ExceptionsReportsService>;
  let mockUserService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [ExceptionProcessingReportComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj('MatDialogRef', ['close']),
        },
        { provide: MAT_DIALOG_DATA, useValue: null },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj('CommonUtils', [
            'openExitModal',
            'updateBannerType',
            'getFormattedDate',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj('ReportsUtils', ['exportCSVReport']),
        },
        {
          provide: ExceptionsReportsService,
          useValue: jasmine.createSpyObj('ExceptionsReportsService', [
            'getExceptionProcessingRoutes',
            'getExceptionProcessingReport',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    mockDialogRef = TestBed.inject(
      MatDialogRef<ExceptionProcessingReportComponent>,
    ) as jasmine.SpyObj<MatDialogRef<ExceptionProcessingReportComponent>>;
    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;
    mockReportsUtils = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    mockExceptionsReportsService = TestBed.inject(
      ExceptionsReportsService,
    ) as jasmine.SpyObj<ExceptionsReportsService>;

    mockUserService = TestBed.inject(
      UserService,
    ) as jasmine.SpyObj<UserService>;
    mockUserService.getCurrentUser$.and.returnValue(of(MOCK_USER));

    fixture = TestBed.createComponent(ExceptionProcessingReportComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize form and call getRouteList with user location', () => {
      const mockUser = { location: 'LOC123' };
      mockUserService.getCurrentUser$.and.returnValue(of(mockUser as any));

      const routeSpy = spyOn<any>(component, 'getRouteList').and.returnValue(
        of({}),
      );

      component.ngOnInit();

      expect(routeSpy).toHaveBeenCalledWith('LOC123');
      expect(component.exceptionProcessingForm instanceof FormGroup).toBeTrue();
      expect(component.minDate instanceof Date).toBeTrue();
      expect(component.maxDate instanceof Date).toBeTrue();
    });
  });

  describe('onExit', () => {
    it('should open exit modal on onExit', () => {
      component.exceptionProcessingForm = new FormBuilder().group({});
      component.onExit();
      expect(mockCommonUtils.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getRouteList', () => {
    it('should populate routeIds when getRouteList is called', (done) => {
      const mockData = {
        response: {
          excepProcRoutes: [{ route: 'RouteB' }, { route: 'RouteA' }],
        },
      };
      mockExceptionsReportsService.getExceptionProcessingRoutes.and.returnValue(
        of(mockData),
      );

      (component as any).getRouteList('XYZ').subscribe(() => {
        expect(component.routeIds[0].label).toBe(STATUS_OPTIONS.ALL_SELECTED);
        expect(component.routeIds.length).toBe(3);
        done();
      });
    });
  });

  describe('getReport', () => {
    it('should close dialog after getting report and no data returned', () => {
      component.exceptionProcessingForm = new FormBuilder().group({
        date: ['2025-01-01'],
        routeIds: ['All'],
      });
      component.currentLocation = 'LOC1';

      mockCommonUtils.getFormattedDate.and.returnValue('2025-01-01');
      mockExceptionsReportsService.getExceptionProcessingReport.and.returnValue(
        of({ response: { exceptionReport: [] } }),
      );

      component.getReport();

      expect(mockCommonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.NO_DATA_AVAILABLE,
      );
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should export CSV when data is available', () => {
      component.exceptionProcessingForm = new FormBuilder().group({
        date: ['2025-01-01'],
        routeIds: ['R1'],
      });
      component.currentLocation = 'LOC1';

      const mockResponse = {
        response: {
          exceptionReport: [{ id: 1, name: 'Test' }],
        },
      };
      mockCommonUtils.getFormattedDate.and.returnValue('2025-01-01');
      mockExceptionsReportsService.getExceptionProcessingReport.and.returnValue(
        of(mockResponse as any),
      );

      component.getReport();

      expect(mockReportsUtils.exportCSVReport).toHaveBeenCalledWith(
        mockResponse.response.exceptionReport,
        REPORT_FILE_NAME,
        jasmine.any(Array),
      );
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
