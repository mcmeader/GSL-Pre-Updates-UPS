import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { STATUS_OPTIONS } from 'src/app/components/shared/shared-constants';

import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { OnRoadOperationsService } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { DryIceReportComponent } from './dry-ice-report.component';
import { REPORT_FILE_NAME } from './dry-ice.constants';

describe('DryIceReportComponent', () => {
  let component: DryIceReportComponent;
  let fixture: ComponentFixture<DryIceReportComponent>;

  let mockDialogRef: jasmine.SpyObj<MatDialogRef<DryIceReportComponent>>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;
  let mockReportsUtils: jasmine.SpyObj<ReportsUtils>;
  let mockOnRoadOperationService: jasmine.SpyObj<OnRoadOperationsService>;
  let mockUserService: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [DryIceReportComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: MAT_DIALOG_DATA, useValue: null },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj('MatDialogRef', ['close']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj('CommonUtils', [
            'openExitModal',
            'getFormattedDate',
            'updateBannerType',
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
          provide: OnRoadOperationsService,
          useValue: jasmine.createSpyObj('OnRoadOperationsService', [
            'getDryIceReport',
            'getDriverLoadRoutes',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    mockDialogRef = TestBed.inject(
      MatDialogRef<DryIceReportComponent>,
    ) as jasmine.SpyObj<MatDialogRef<DryIceReportComponent>>;
    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;
    mockReportsUtils = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    mockOnRoadOperationService = TestBed.inject(
      OnRoadOperationsService,
    ) as jasmine.SpyObj<OnRoadOperationsService>;

    mockUserService = TestBed.inject(
      UserService,
    ) as jasmine.SpyObj<UserService>;
    mockUserService.getCurrentUser$.and.returnValue(of(MOCK_USER));

    fixture = TestBed.createComponent(DryIceReportComponent);
    component = fixture.componentInstance;
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize form and call getRouteList()', () => {
      const mockUser = { location: 'L123' };
      mockUserService.getCurrentUser$.and.returnValue(of(mockUser as any));
      const getRouteSpy = spyOn<any>(component, 'getRouteList').and.returnValue(
        of(void 0),
      );

      component.ngOnInit();

      expect(getRouteSpy).toHaveBeenCalled();
      expect(component.locationCode).toBe('L123');
      expect(component.minDate instanceof Date).toBeTrue();
      expect(component.maxDate instanceof Date).toBeTrue();
      expect(component.dryIceForm instanceof FormGroup).toBeTrue();
    });
  });

  describe('onExit', () => {
    it('should open exit modal on onExit', () => {
      component.dryIceForm = new FormBuilder().group({});
      component.onExit();
      expect(mockCommonUtils.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getRouteList', () => {
    it('should map and sort routes in getRouteList', (done) => {
      const mockResponse = {
        response: {
          dLRoutes: [{ route: 'RouteB' }, { route: 'RouteA' }],
        },
      };
      mockOnRoadOperationService.getDriverLoadRoutes.and.returnValue(
        of(mockResponse),
      );

      (component as any).getRouteList().subscribe(() => {
        expect(component.routes[0].label).toBe(STATUS_OPTIONS.ALL_SELECTED);
        expect(component.routes.length).toBe(3);
        expect(component.routes[1].label).toBe('RouteA');
        done();
      });
    });
  });

  describe('getReport', () => {
    it('should export CSV report when data exists', () => {
      component.dryIceForm = new FormBuilder().group({
        date: ['2025-01-01'],
        route: ['R1'],
        reportFormat: [Options.CSV],
      });
      mockCommonUtils.getFormattedDate.and.returnValue('2025-01-01');

      const mockData = { response: [{ id: 1, route: 'R1' }] };
      mockOnRoadOperationService.getDryIceReport.and.returnValue(
        of(mockData) as any,
      );

      component.getReport();

      expect(mockReportsUtils.exportCSVReport).toHaveBeenCalledWith(
        mockData.response,
        REPORT_FILE_NAME,
        jasmine.any(Array),
      );
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should show banner when no data available', () => {
      component.dryIceForm = new FormBuilder().group({
        date: ['2025-01-01'],
        route: ['R2'],
        reportFormat: [Options.CSV],
      });
      mockCommonUtils.getFormattedDate.and.returnValue('2025-01-01');

      mockOnRoadOperationService.getDryIceReport.and.returnValue(
        of({ response: [] } as any),
      );

      component.getReport();

      expect(mockCommonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.NO_DATA_AVAILABLE,
      );
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should handle ALL_SELECTED route correctly', () => {
      component.dryIceForm = new FormBuilder().group({
        date: ['2025-01-01'],
        route: { value: STATUS_OPTIONS.ALL_SELECTED },
      });
      mockCommonUtils.getFormattedDate.and.returnValue('2025-01-01');

      mockOnRoadOperationService.getDryIceReport.and.returnValue(
        of({ response: [] } as any),
      );

      component.getReport();

      expect(mockOnRoadOperationService.getDryIceReport).toHaveBeenCalledWith(
        '2025-01-01',
        STATUS_OPTIONS.ALL_SELECTED,
      );
    });
  });
});
