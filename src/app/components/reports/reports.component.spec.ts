import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { Reports } from 'src/app/core/enums/role-permissions.enum';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { EdiReportsService } from 'src/app/core/services/reports/edi/edi-reports.service';
import { ErrorReportsService } from 'src/app/core/services/reports/error/error-reports.service';
import { InventoryReportsService } from 'src/app/core/services/reports/inventory/inventory-reports.service';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import {
  MOCK_USER,
  mockEDIReport,
  mockEdiErrorReports,
  mockEdiGroupReports,
  mockErrorReports,
  mockGroupError,
  mockGroupInventoryReport,
  mockLocationError,
  mockLocationInventoryReport,
} from '../shared/mock-api-return-values.constants';
import { InboundExtractComponent } from './report-popups/groups/inbound/inbound-extract/inbound-extract.component';
import { WarehouseScanComponent } from './report-popups/groups/inbound/warehouse-scan/warehouse-scan.component';
import { ExceptionsScansComponent } from './report-popups/groups/other/exceptions-scans/exceptions-scans.component';
import { HeavygoodsForecastComponent } from './report-popups/groups/other/heavygoods-forecast/heavygoods-forecast.component';
import { ManifestComponent } from './report-popups/groups/position-based/manifest/manifest.component';
import { OutboundExtractComponent } from './report-popups/groups/position-based/outbound-extract/outbound-extract.component';
import { OutboundScanComponent } from './report-popups/groups/position-based/outbound-scan/outbound-scan.component';
import { UldExtractComponent } from './report-popups/groups/position-based/uld-extract/uld-extract.component';
import { RevenueRecoveryAuditComponent } from './report-popups/groups/revenue-recovery/revenue-recovery-audit/revenue-recovery-audit.component';
import { ReportsComponent } from './reports.component';
import { EDI, ERRORS, INVENTORY } from './reports.constants';

describe('ReportsComponent', () => {
  let component: ReportsComponent;
  let fixture: ComponentFixture<ReportsComponent>;
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  let ediReportsService: jasmine.SpyObj<EdiReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let inventoryReportsService: jasmine.SpyObj<InventoryReportsService>;
  let errorReportsService: jasmine.SpyObj<ErrorReportsService>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let serviceProviderSpy: jasmine.SpyObj<RuntimeServiceProvider>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReportsComponent],
      imports: [],
      providers: [
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
        {
          provide: EdiReportsService,
          useValue: jasmine.createSpyObj(EdiReportsService, [
            'getEdiReport',
            'getEdiGroupReport',
            'getEdiErrorReport',
            'getGroupErrorReport',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
        {
          provide: InventoryReportsService,
          useValue: jasmine.createSpyObj(InventoryReportsService, [
            'getLocationInventoryReport',
            'getGroupInventoryReport',
          ]),
        },
        {
          provide: ErrorReportsService,
          useValue: jasmine.createSpyObj(ErrorReportsService, [
            'getLocationErrorReport',
            'getGroupErrorReport',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(ReportsComponent);
    component = fixture.componentInstance;
    ediReportsService = TestBed.inject(
      EdiReportsService,
    ) as jasmine.SpyObj<EdiReportsService>;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as jasmine.SpyObj<RuntimeServiceProvider>;
    serviceProviderSpy.getService.and.returnValue(of(userServiceSpy));
    inventoryReportsService = TestBed.inject(
      InventoryReportsService,
    ) as jasmine.SpyObj<InventoryReportsService>;
    errorReportsService = TestBed.inject(
      ErrorReportsService,
    ) as jasmine.SpyObj<ErrorReportsService>;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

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
    it('should get EDI Report in excel file when a EDI_REPORT download button is clicked', () => {
      ediReportsService.getEdiReport.and.returnValue(
        of({
          code: 200,
          status: 'OK',
          response: {
            ediReport: mockEDIReport,
          },
        }),
      );
      component.buttonGroupClick({
        text: EDI.buttons[0].text,
        downloadOnly: true,
        enum: Reports.EDI_REPORT,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
    it('should get EDI group Report in excel file when a EDI_GROUP_REPORT download button is clicked', () => {
      ediReportsService.getEdiGroupReport.and.returnValue(
        of({
          code: 200,
          status: 'OK',
          response: {
            ediGroupReport: mockEdiGroupReports,
          },
        }),
      );
      component.buttonGroupClick({
        text: EDI.buttons[1].text,
        downloadOnly: true,
        enum: Reports.EDI_GROUP_REPORT,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
    it('should get EDI error Report in excel file when a EDI_ERROR_REPORT download button is clicked', () => {
      ediReportsService.getEdiErrorReport.and.returnValue(
        of({
          code: 200,
          status: 'OK',
          response: {
            ediErrorReport: mockEdiErrorReports,
          },
        }),
      );
      component.buttonGroupClick({
        text: EDI.buttons[2].text,
        downloadOnly: true,
        enum: Reports.EDI_ERROR_REPORT,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
    it('should get EDI error Report in excel file when a EDI_GROUP_ERROR_REPORT download button is clicked', () => {
      ediReportsService.getGroupErrorReport.and.returnValue(
        of({
          code: 200,
          status: 'OK',
          response: {
            ediGroupErrorReport: mockErrorReports,
          },
        }),
      );
      component.buttonGroupClick({
        text: EDI.buttons[3].text,
        downloadOnly: true,
        enum: Reports.EDI_GROUP_ERROR_REPORT,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });

    it('should get LocationInventory Report in excel file when a LOCATION_INVENTORY download button is clicked', () => {
      inventoryReportsService.getLocationInventoryReport.and.returnValue(
        of({
          response: {
            locationInventory: mockLocationInventoryReport,
          },
        }),
      );
      component.buttonGroupClick({
        text: INVENTORY.buttons[0].text,
        downloadOnly: true,
        enum: Reports.LOCATION_INVENTORY,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
    it('should get GroupInventory Report in excel file when a GROUP_INVENTORY download button is clicked', () => {
      inventoryReportsService.getGroupInventoryReport.and.returnValue(
        of({
          response: {
            groupInventory: mockGroupInventoryReport,
          },
        }),
      );
      component.buttonGroupClick({
        text: INVENTORY.buttons[1].text,
        downloadOnly: true,
        enum: Reports.GROUP_INVENTORY,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
    it('should get LocationError Report in excel file when a LOCATION_ERROR download button is clicked', () => {
      errorReportsService.getLocationErrorReport.and.returnValue(
        of({
          response: {
            errorReports: mockLocationError,
          },
        }),
      );
      component.buttonGroupClick({
        text: ERRORS.buttons[0].text,
        downloadOnly: true,
        enum: Reports.LOCATION_ERROR,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
    it('should get GroupError Report in excel file when a GROUP_ERROR download button is clicked', () => {
      errorReportsService.getGroupErrorReport.and.returnValue(
        of({
          response: {
            errorReports: mockGroupError,
          },
        }),
      );
      component.buttonGroupClick({
        text: ERRORS.buttons[1].text,
        downloadOnly: true,
        enum: Reports.GROUP_ERROR,
      });
      expect(component['reportUtils'].exportCSVReport).toHaveBeenCalled();
    });
  });
  describe('openModal', () => {
    const defaultOption = {
      disableClose: true,
      autoFocus: false,
    };
    it('should open OutboundExtractComponent when buttonType is OUTBOUND_EXTRACT', () => {
      component.openModal(Reports.OUTBOUND_EXTRACT);
      expect(dialogSpy.open).toHaveBeenCalledWith(OutboundExtractComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open OutboundScanComponent when buttonType is OUTBOUND_SCAN', () => {
      component.openModal(Reports.OUTBOUND_SCAN);
      expect(dialogSpy.open).toHaveBeenCalledWith(OutboundScanComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open ManifestComponent when buttonType is MANIFEST', () => {
      component.openModal(Reports.MANIFEST);
      expect(dialogSpy.open).toHaveBeenCalledWith(ManifestComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open UldExtractComponent when buttonType is ULD_EXTRACT', () => {
      component.openModal(Reports.ULD_EXTRACT);
      expect(dialogSpy.open).toHaveBeenCalledWith(UldExtractComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open RevenueRecoveryAuditComponent when buttonType is REVENUE_RECOVERY_AUDIT', () => {
      component.openModal(Reports.REVENUE_RECOVERY_AUDIT);
      expect(dialogSpy.open).toHaveBeenCalledWith(
        RevenueRecoveryAuditComponent,
        {
          minWidth: '350px',
          ...defaultOption,
        },
      );
    });

    it('should open InboundExtractComponent when buttonType is INBOUND_EXTRACT', () => {
      component.openModal(Reports.INBOUND_EXTRACT);
      expect(dialogSpy.open).toHaveBeenCalledWith(InboundExtractComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open WarehouseScanComponent when buttonType is WAREHOUSE_SCAN', () => {
      component.openModal(Reports.WAREHOUSE_SCAN);
      expect(dialogSpy.open).toHaveBeenCalledWith(WarehouseScanComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open ExceptionsScansComponent when buttonType is EXCEPTIONS_SCANS', () => {
      component.openModal(Reports.EXCEPTIONS_SCANS);
      expect(dialogSpy.open).toHaveBeenCalledWith(ExceptionsScansComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });

    it('should open HeavygoodsForecastComponent when buttonType is HEAVYGOODS_FORECAST', () => {
      component.openModal(Reports.HEAVYGOODS_FORECAST);
      expect(dialogSpy.open).toHaveBeenCalledWith(HeavygoodsForecastComponent, {
        minWidth: '350px',
        ...defaultOption,
      });
    });
  });
});
