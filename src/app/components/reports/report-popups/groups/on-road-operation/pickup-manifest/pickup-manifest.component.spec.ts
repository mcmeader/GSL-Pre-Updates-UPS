import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';

import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { OnRoadOperationsService } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { PickupManifestComponent } from './pickup-manifest.component';

describe('PickupManifestComponent', () => {
  let component: PickupManifestComponent;
  let fixture: ComponentFixture<PickupManifestComponent>;
  let mockUserSpy: jasmine.SpyObj<UserService>;

  const mockDialogRef = { close: jasmine.createSpy('close') };
  const mockOnRoadOperationsService = {
    getPickupManifest: jasmine.createSpy('getPickupManifest').and.returnValue(
      of({
        response: {
          pickupManifests: [
            { stop: 1, time: '2025-01-01', loop: 'A', userId: 'U1' },
          ],
        },
      }),
    ),
    getPickupManifestRoutes: jasmine
      .createSpy('getPickupManifestRoutes')
      .and.returnValue(
        of({
          response: { dLRoutes: [{ route: 'Route 1' }] },
        }),
      ),
  };

  const mockCommonUtils = {
    openExitModal: jasmine.createSpy('openExitModal'),
    updateBannerType: jasmine.createSpy('updateBannerType'),
    updateLoadingModal: jasmine.createSpy('updateLoadingModal'),
    lockUpdateLoadingModal: jasmine.createSpy('lockUpdateLoadingModal'),
    getFormattedDate: jasmine
      .createSpy('getFormattedDate')
      .and.callFake(() => '2025-01-01'),
  };

  const mockReportsUtils = {
    exportCSVReport: jasmine.createSpy('exportCSVReport'),
    exportPdfReport: jasmine.createSpy('exportPdfReport'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PickupManifestComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: null },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentUser$']),
        },
        {
          provide: OnRoadOperationsService,
          useValue: mockOnRoadOperationsService,
        },
        { provide: CommonUtils, useValue: mockCommonUtils },
        { provide: ReportsUtils, useValue: mockReportsUtils },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PickupManifestComponent);
    component = fixture.componentInstance;

    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize form on ngOnInit', () => {
      component.ngOnInit();
      expect(component.pickupManifestForm).toBeTruthy();
      expect(
        mockOnRoadOperationsService.getPickupManifestRoutes,
      ).toHaveBeenCalled();
    });
  });

  describe('onExit', () => {
    it('should call openExitModal on onExit()', () => {
      component.pickupManifestForm = new FormGroup({});
      component.routes = [];
      component.onExit();
      expect(mockCommonUtils.openExitModal).toHaveBeenCalled();
    });
  });

  describe('radioChange', () => {
    it('should change report format when radioChange is called', () => {
      const fb = new FormBuilder();
      component.pickupManifestForm = fb.group({ reportFormat: [Options.PDF] });
      component.radioChange(Options.CSV);
      expect(component.pickupManifestForm.get('reportFormat')?.value).toBe(
        Options.CSV,
      );
    });
  });

  describe('isDuplicate', () => {
    it('should set driverUserID to ALL if route is All', () => {
      const fb = new FormBuilder();
      component.pickupManifestForm = fb.group({ route: { value: 'All' } });
      component.isDuplicate([{ userId: 'U1' }] as any);
      expect(component.driverUserID).toBe('ALL');
    });
  });

  describe('setReportLoop', () => {
    it('should set reportLoop correctly when route is All', () => {
      const fb = new FormBuilder();
      component.pickupManifestForm = fb.group({ route: { value: 'All' } });
      const mockReport = { response: { loop: 'LoopA' } } as any;
      component.setReportLoop(mockReport, [{ stop: 1 }] as any);
      expect(component.reportLoop).toBe('ALL');
    });
  });

  describe('onSubmit', () => {
    it('should export PDF report when format is PDF', () => {
      component.location = 'Test';
      component.pickupManifestForm = new FormBuilder().group({
        fromDate: [new Date()],
        toDate: [new Date()],
        route: ['All'],
        reportFormat: [Options.PDF],
      });
      spyOn(component, 'groupByStop').and.returnValue([]);
      component.onSubmit();

      expect(mockOnRoadOperationsService.getPickupManifest).toHaveBeenCalled();
    });

    it('should export CSV report when format is CSV', () => {
      component.location = 'Test';
      component.pickupManifestForm = new FormBuilder().group({
        fromDate: [new Date()],
        toDate: [new Date()],
        route: ['All'],
        reportFormat: [Options.CSV],
      });
      component.onSubmit();
      expect(mockReportsUtils.exportCSVReport).toHaveBeenCalled();
    });

    it('should call updateBannerType when no data', () => {
      mockOnRoadOperationsService.getPickupManifest.and.returnValue(
        of({
          response: { pickupManifests: [] },
        }),
      );

      component.location = 'Test';
      component.pickupManifestForm = new FormBuilder().group({
        fromDate: [new Date()],
        toDate: [new Date()],
        route: ['All'],
        reportFormat: [Options.PDF],
      });

      component.onSubmit();
      expect(mockCommonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.NO_DATA_AVAILABLE,
      );
    });
  });

  describe('groupByStop', () => {
    it('should group pickup manifests by stop', () => {
      const mockManifests = [
        { stop: 1, time: '2025-01-01T10:00:00', loop: 'A' },
        { stop: 2, time: '2025-01-01T12:00:00', loop: 'A' },
      ] as any;

      const grouped = component.groupByStop(mockManifests);
      expect(grouped.length).toBe(2);
      expect(grouped[0].pickupManifests.length).toBe(1);
    });
  });
});
