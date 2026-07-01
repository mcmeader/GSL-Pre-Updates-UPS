import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { Reports } from 'src/app/core/enums/role-permissions.enum';
import { GroupError } from 'src/app/core/models/reports/error-reports.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { ErrorReportsService } from 'src/app/core/services/reports/error/error-reports.service';
import {
  mockGroupError,
  mockLocationError,
} from 'src/app/core/services/reports/error/error-reports.service.spec';
import { InventoryReportsService } from 'src/app/core/services/reports/inventory/inventory-reports.service';
import {
  mockGroupInventoryReport,
  mockLocationInventoryReport,
} from 'src/app/core/services/reports/inventory/inventory-reports.service.spec';
import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import {
  mockAgedStatusReport,
  mockPackageNotFoundReport,
} from 'src/app/core/services/reports/other/other-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '../shared/mock-api-return-values.constants';
import { CollectedComponent } from './report-popups/groups/cods/collected/collected.component';
import { GroupCodExtractComponent } from './report-popups/groups/cods/group-cod-extract/group-cod-extract.component';
import { OutForDeliveryComponent } from './report-popups/groups/cods/out-for-delivery/out-for-delivery.component';
import { ReconcileReportComponent } from './report-popups/groups/cods/reconcile-report/reconcile-report.component';
import { ReconcileComponent } from './report-popups/groups/cods/reconcile/reconcile.component';
import { BuildingScanReportComponent } from './report-popups/groups/exceptions-reports/building-scan-report/building-scan-report.component';
import { ExceptionProcessingReportComponent } from './report-popups/groups/exceptions-reports/exception-processing-report/exception-processing-report.component';
import { HandoverScanReportComponent } from './report-popups/groups/exceptions-reports/handover-scan-report/handover-scan-report.component';
import { GroupEdwComponent } from './report-popups/groups/ido/group-edw/group-edw.component';
import { GroupForecastComponent } from './report-popups/groups/ido/group-forecast/group-forecast.component';
import { LocationEdwComponent } from './report-popups/groups/ido/location-edw/location-edw.component';
import { LocationForecastComponent } from './report-popups/groups/ido/location-forecast/location-forecast.component';
import { DeliveryManifestComponent } from './report-popups/groups/on-road-operation/delivery-manifest/delivery-manifest.component';
import { DriverLoadReportComponent } from './report-popups/groups/on-road-operation/driver-load-report/driver-load-report.component';
import { LoadDiscrepenancyReportComponent } from './report-popups/groups/on-road-operation/load-discepenancy-report/load-discepenancy-report.component';
import { PickupManifestComponent } from './report-popups/groups/on-road-operation/pickup-manifest/pickup-manifest.component';
import { SendAgainComponent } from './report-popups/groups/on-road-operation/send-again/send-again.component';
import { AgedPackageStatusComponent } from './report-popups/groups/other/aged-package-status/aged-package-status.component';
import { NonUpsBarcodeExtractComponent } from './report-popups/groups/other/non-ups-barcode-extract/non-ups-barcode-extract.component';
import { RetailActivityReportComponent } from './report-popups/groups/other/retail-activity-report/retail-activity-report.component';
import { GroupSummaryComponent } from './report-popups/groups/summaries/group-summary/group-summary.component';
import { LocationSummaryComponent } from './report-popups/groups/summaries/location-summary/location-summary.component';
import { ReportsComponent } from './reports.component';
import { ERRORS, INVENTORY, OTHER } from './reports.constants';

describe('ReportsComponent', () => {
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const modalParams = {
    minWidth: '25rem',
    disableClose: true,
    autoFocus: false,
  };

  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;
  let inventoryReportsService: jasmine.SpyObj<InventoryReportsService>;
  let otherReportsService: jasmine.SpyObj<OtherReportsService>;
  let errorReportsService: jasmine.SpyObj<ErrorReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let reportUtilSpy: jasmine.SpyObj<ReportsUtils>;
  let mockLocSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReportsComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: InventoryReportsService,
          useValue: jasmine.createSpyObj(InventoryReportsService, [
            'getLocationInventoryReport',
            'getGroupInventoryReport',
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
          provide: LocationService,
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentLocation$']),
        },
        {
          provide: OtherReportsService,
          useValue: jasmine.createSpyObj(OtherReportsService, [
            'getAgedRetailStatusReport',
            'getPackageNotFoundReport',
          ]),
        },
        {
          provide: ErrorReportsService,
          useValue: jasmine.createSpyObj(ErrorReportsService, [
            'getLocationErrorReport',
            'getGroupErrorReport',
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
    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    inventoryReportsService = TestBed.inject(
      InventoryReportsService,
    ) as jasmine.SpyObj<InventoryReportsService>;
    inventoryReportsService.getLocationInventoryReport.and.returnValue(
      of({
        response: {
          locationInventory: mockLocationInventoryReport,
        },
      }),
    );
    inventoryReportsService.getGroupInventoryReport.and.returnValue(
      of({
        response: {
          inventory: mockGroupInventoryReport,
        },
      }),
    );
    otherReportsService = TestBed.inject(
      OtherReportsService,
    ) as jasmine.SpyObj<OtherReportsService>;
    otherReportsService.getAgedRetailStatusReport.and.returnValue(
      of({
        response: mockAgedStatusReport,
      }),
    );
    otherReportsService.getPackageNotFoundReport.and.returnValue(
      of({
        response: mockPackageNotFoundReport,
      }),
    );

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    errorReportsService = TestBed.inject(
      ErrorReportsService,
    ) as jasmine.SpyObj<ErrorReportsService>;
    errorReportsService.getLocationErrorReport.and.returnValue(
      of({
        response: {
          locationError: mockLocationError,
        },
      }),
    );
    errorReportsService.getGroupErrorReport.and.returnValue(
      of({
        response: {
          groupError: mockGroupError as unknown as GroupError[],
        },
      }),
    );

    reportUtilSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;

    mockLocSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    mockLocSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('buttonGroupClicked', () => {
    it('should open modal when a non-download-only button is clicked', () => {
      const openModalSpy = spyOn(component, 'openModal');
      component.buttonGroupClick({ text: 'test', downloadOnly: false });
      expect(openModalSpy).toHaveBeenCalled();
    });

    it('should get LocationInventory Report in excel file when a LOCATION_INVENTORY download button is clicked', () => {
      component.buttonGroupClick({
        text: INVENTORY.buttons[0].text,
        downloadOnly: true,
        enum: Reports.LOCATION_INVENTORY,
      });
      expect(reportUtilSpy.exportCSVReport).toHaveBeenCalled();
    });

    it('should get GroupInventory Report in excel file when a GROUP_INVENTORY download button is clicked', () => {
      component.buttonGroupClick({
        text: INVENTORY.buttons[0].text,
        downloadOnly: true,
        enum: Reports.GROUP_INVENTORY,
      });
      expect(reportUtilSpy.exportCSVReport).toHaveBeenCalled();
    });

    it('should get AgedRetailStatus Report in excel file when a AGED_RETAIL_STATUS download button is clicked', fakeAsync(() => {
      component.buttonGroupClick({
        text: OTHER.buttons[3].text,
        downloadOnly: true,
        enum: Reports.AGED_RETAIL_STATUS,
      });
      tick(0);
      expect(component['reportUtils'].exportPdfReport).toHaveBeenCalled();
    }));

    it('should get Package not found Report in excel file when a PACKAGE_NOT_FOUND download button is clicked', () => {
      component.buttonGroupClick({
        text: OTHER.buttons[4].text,
        downloadOnly: true,
        enum: Reports.PACKAGE_NOT_FOUND,
      });
      expect(reportUtilSpy.exportCSVReport).toHaveBeenCalled();
    });
  });

  describe('openModal', () => {
    it('should open the driver load report modal', () => {
      component.openModal(Reports.DRIVER_LOAD_REPORT);
      expect(mockDialog.open).toHaveBeenCalledWith(
        DriverLoadReportComponent,
        modalParams,
      );
    });

    it('should open the delivery manifest modal', () => {
      component.openModal(Reports.DELIVERY_MANIFEST);
      expect(mockDialog.open).toHaveBeenCalledWith(
        DeliveryManifestComponent,
        modalParams,
      );
    });

    it('should open the pickup manifest modal', () => {
      component.openModal(Reports.PICKUP_MANIFEST);
      expect(mockDialog.open).toHaveBeenCalledWith(
        PickupManifestComponent,
        modalParams,
      );
    });

    it('should open the load discrepancy modal', () => {
      component.openModal(Reports.LOAD_DISCREPANCY_REPORT);
      expect(mockDialog.open).toHaveBeenCalledWith(
        LoadDiscrepenancyReportComponent,
        modalParams,
      );
    });

    it('should open the send again modal', () => {
      component.openModal(Reports.SEND_AGAIN);
      expect(mockDialog.open).toHaveBeenCalledWith(
        SendAgainComponent,
        modalParams,
      );
    });

    it('should open the cod out for delivery modal', () => {
      component.openModal(Reports.COD_OUT_FOR_DELIVERY);
      expect(mockDialog.open).toHaveBeenCalledWith(
        OutForDeliveryComponent,
        modalParams,
      );
    });

    it('should open the cod reconcile modal', () => {
      const modalOption = {
        ...modalParams,
        minWidth: '350px',
      };
      component.openModal(Reports.COD_RECONCILE);
      expect(mockDialog.open).toHaveBeenCalledWith(
        ReconcileComponent,
        modalOption,
      );
    });

    it('should open the cod reconcile report modal', () => {
      component.openModal(Reports.COD_RECONCILE_REPORT);
      expect(mockDialog.open).toHaveBeenCalledWith(
        ReconcileReportComponent,
        modalParams,
      );
    });

    it('should open the cod collected cleared modal', () => {
      component.openModal(Reports.COD_COLLECTED_CLEARED);
      expect(mockDialog.open).toHaveBeenCalledWith(
        CollectedComponent,
        modalParams,
      );
    });

    it('should open the group cod extract modal', () => {
      const modalOption = {
        ...modalParams,
        minWidth: '350px',
      };
      component.openModal(Reports.GROUP_COD_EXTRACT);
      expect(mockDialog.open).toHaveBeenCalledWith(
        GroupCodExtractComponent,
        modalOption,
      );
    });

    it('should open the handover scan report modal', () => {
      const modalOption = {
        ...modalParams,
        minWidth: '350px',
      };
      component.openModal(Reports.HANDOVER_SCAN_REPORT);
      expect(mockDialog.open).toHaveBeenCalledWith(
        HandoverScanReportComponent,
        modalOption,
      );
    });

    it('should open the exception processing report modal', () => {
      const modalOption = {
        ...modalParams,
        minWidth: '350px',
      };
      component.openModal(Reports.EXCEPTION_PROCESSING_REPORT);
      expect(mockDialog.open).toHaveBeenCalledWith(
        ExceptionProcessingReportComponent,
        modalOption,
      );
    });
  });

  it('should open the building scan report modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '350px',
    };
    component.openModal(Reports.BUILDING_SCAN_EXPORT);
    expect(mockDialog.open).toHaveBeenCalledWith(
      BuildingScanReportComponent,
      modalOption,
    );
  });

  it('should open the location summary modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '302px',
    };
    component.openModal(Reports.LOCATION_SUMMARY);
    expect(mockDialog.open).toHaveBeenCalledWith(
      LocationSummaryComponent,
      modalOption,
    );
  });

  it('should open the group summary modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '302px',
    };
    component.openModal(Reports.GROUP_SUMMARY);
    expect(mockDialog.open).toHaveBeenCalledWith(
      GroupSummaryComponent,
      modalOption,
    );
  });

  it('should open the aged package status modal', () => {
    component.openModal(Reports.AGED_PACKAGE_STATUS);
    expect(mockDialog.open).toHaveBeenCalledWith(
      AgedPackageStatusComponent,
      modalParams,
    );
  });

  it('should open the retail activity report modal', () => {
    component.openModal(Reports.RETAIL_ACTIVITY_REPORT);
    expect(mockDialog.open).toHaveBeenCalledWith(
      RetailActivityReportComponent,
      modalParams,
    );
  });

  it('should open the non-ups barcode extract modal', () => {
    component.openModal(Reports.NON_UPS_BARCODE_EXTRACT);
    expect(mockDialog.open).toHaveBeenCalledWith(
      NonUpsBarcodeExtractComponent,
      modalParams,
    );
  });

  it('should open the location forecast modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '337px',
    };
    component.openModal(Reports.LOCATION_FORECAST);
    expect(mockDialog.open).toHaveBeenCalledWith(
      LocationForecastComponent,
      modalOption,
    );
  });

  it('should open the group forecast modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '337px',
    };
    component.openModal(Reports.GROUP_FORECAST);
    expect(mockDialog.open).toHaveBeenCalledWith(
      GroupForecastComponent,
      modalOption,
    );
  });

  it('should open the location edw modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '337px',
    };
    component.openModal(Reports.LOCATION_EDW);
    expect(mockDialog.open).toHaveBeenCalledWith(
      LocationEdwComponent,
      modalOption,
    );
  });

  it('should open the group edw modal', () => {
    const modalOption = {
      ...modalParams,
      minWidth: '337px',
    };
    component.openModal(Reports.GROUP_EDW);
    expect(mockDialog.open).toHaveBeenCalledWith(
      GroupEdwComponent,
      modalOption,
    );
  });
});
