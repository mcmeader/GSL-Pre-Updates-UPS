import { ComponentType } from '@angular/cdk/portal';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  ViewChild,
  ViewContainerRef,
} from '@angular/core';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { map, mergeMap, Observable, take } from 'rxjs';

import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { UserRoles } from 'src/app/core/enums';
import {
  ReportCluster,
  Reports,
} from 'src/app/core/enums/role-permissions.enum';
import { CurrentLocation } from 'src/app/core/models/admin/location-admin.model';
import { AgedRetailStatus } from 'src/app/core/models/reports/reports.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/admin/user/user.service';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { EdiReportsService } from 'src/app/core/services/reports/edi/edi-reports.service';
import { ErrorReportsService } from 'src/app/core/services/reports/error/error-reports.service';
import { InventoryReportsService } from 'src/app/core/services/reports/inventory/inventory-reports.service';
import { SciReportService } from 'src/app/core/services/reports/sci/sci-report.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsPermissionsUtils } from 'src/app/core/utils/permissions/reports-permissions/reports-permissions.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BANNER_TYPE } from '../banner/banner.constants';
import { InboundExtractComponent } from './report-popups/groups/inbound/inbound-extract/inbound-extract.component';
import { WarehouseScanComponent } from './report-popups/groups/inbound/warehouse-scan/warehouse-scan.component';
import { ExceptionsScansComponent } from './report-popups/groups/other/exceptions-scans/exceptions-scans.component';
import { HeavygoodsForecastComponent } from './report-popups/groups/other/heavygoods-forecast/heavygoods-forecast.component';
import { ManifestComponent } from './report-popups/groups/position-based/manifest/manifest.component';
import { OutboundExtractComponent } from './report-popups/groups/position-based/outbound-extract/outbound-extract.component';
import { OutboundScanComponent } from './report-popups/groups/position-based/outbound-scan/outbound-scan.component';
import { UldExtractComponent } from './report-popups/groups/position-based/uld-extract/uld-extract.component';
import { RevenueRecoveryAuditComponent } from './report-popups/groups/revenue-recovery/revenue-recovery-audit/revenue-recovery-audit.component';
import {
  AGED_RETAIL_STATUS_PDF_REPORT,
  CONSTS,
  EDI,
  ERRORS,
  INVENTORY,
  REPORT_BUTTON_GROUPS,
  ReportButton,
  SCI,
  sortCodeAllOption,
} from './reports.constants';

@Component({
  selector: 'app-reports',
  templateUrl: './reports.component.html',
  styleUrls: ['./reports.component.scss'],
  standalone: false,
})
export class ReportsComponent implements OnInit {
  private readonly _sortCodeService = inject(SortCodeService);
  private userService = inject(UserService);
  private locationService = inject(LocationService);
  private destroy = inject(DestroyRef);

  readonly REPORT_BUTTON_GROUPS = REPORT_BUTTON_GROUPS;
  readonly SCI_REPORTS = SCI;
  readonly ReportCluster = ReportCluster;
  readonly CONSTS = CONSTS;
  readonly REPORTS = Reports;
  readonly AGED_RETAIL_STATUS_PDF_REPORT = AGED_RETAIL_STATUS_PDF_REPORT;

  agedRetailStatusReport!: AgedRetailStatus[];
  currentLocation!: CurrentLocation;
  locationCode!: string;
  isIDO!: boolean;
  userRole!: UserRoles;
  sciIndicator = 0;

  @ViewChild('pdfContainer', { read: ViewContainerRef })
  pdfContainer!: ViewContainerRef;

  constructor(
    private dialog: MatDialog,
    private commonUtils: CommonUtils,
    private reportUtils: ReportsUtils,
    public roleUtils: ReportsPermissionsUtils,
    private inventoryReportsService: InventoryReportsService,
    private ediReportsService: EdiReportsService,
    private errorReportsService: ErrorReportsService,
    private sciReportService: SciReportService,
  ) {}

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((user) => {
        this.sciIndicator = user.sciIndicator ?? 0;
        this.userRole = user?.roleName || '';
      });

    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currentLocation = val;
      });

    this.getSortCodes();
  }

  buttonGroupClick($event: ReportButton) {
    if ($event.downloadOnly) {
      this.handleDownloadOnlyButtons($event);
    } else {
      this.openModal($event.enum);
    }
  }

  openModal(buttonType: Reports | undefined) {
    switch (buttonType) {
      case Reports.OUTBOUND_EXTRACT:
        this.openDialog(OutboundExtractComponent, { minWidth: '350px' });
        break;
      case Reports.OUTBOUND_SCAN:
        this.openDialog(OutboundScanComponent, { minWidth: '350px' });
        break;
      case Reports.MANIFEST:
        this.openDialog(ManifestComponent, { minWidth: '350px' });
        break;
      case Reports.ULD_EXTRACT:
        this.openDialog(UldExtractComponent, { minWidth: '350px' });
        break;
      case Reports.REVENUE_RECOVERY_AUDIT:
        this.openDialog(RevenueRecoveryAuditComponent, { minWidth: '350px' });
        break;
      case Reports.INBOUND_EXTRACT:
        this.openDialog(InboundExtractComponent, { minWidth: '350px' });
        break;
      case Reports.WAREHOUSE_SCAN:
        this.openDialog(WarehouseScanComponent, { minWidth: '350px' });
        break;
      case Reports.EXCEPTIONS_SCANS:
        this.openDialog(ExceptionsScansComponent, { minWidth: '350px' });
        break;
      case Reports.HEAVYGOODS_FORECAST:
        this.openDialog(HeavygoodsForecastComponent, { minWidth: '350px' });
        break;
      default:
        break;
    }
  }

  openDialog(
    component: ComponentType<unknown>,
    data?: MatDialogConfig<unknown>,
  ) {
    const defaultOption = {
      minWidth: '400px',
      disableClose: true,
      autoFocus: false,
    };
    const dataOption = {
      ...defaultOption,
      ...data,
    };
    this.dialog.open(component, !data ? defaultOption : dataOption);
  }

  /**
   * Used to get sort codes
   *
   * @private
   * @memberof ReportsComponent
   */
  private getSortCodes() {
    return this._sortCodeService
      .getSortCodes()
      .pipe(
        take(1),
        map((sortCodeResponse) => {
          const sortCodes = sortCodeResponse?.response?.sortCodes || [];
          if (sortCodes.length) {
            const options = [...sortCodes].map((sortCode) => {
              return {
                label: sortCode.sorttype,
                value: sortCode.sorttype,
              };
            });

            this._sortCodeService.sortCodeOption.set([
              sortCodeAllOption,
              ...options,
            ]);
            return;
          }

          this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
        }),
      )
      .subscribe();
  }

  private handleDownloadOnlyButtons(buttonType: ReportButton) {
    this.userService
      .getCurrentUser$()
      .pipe(
        take(1),
        mergeMap(() => {
          //Change this type once implementing APIs
          let service!: Observable<void>;
          switch (buttonType.enum) {
            case Reports.LOCATION_INVENTORY:
              service = this.getLocationInventoryReport();
              break;
            case Reports.GROUP_INVENTORY:
              service = this.getGroupInventoryReport();
              break;
            case Reports.LOCATION_ERROR:
              service = this.getLocationErrorReport();
              break;
            case Reports.GROUP_ERROR:
              service = this.getGroupErrorReport();
              break;
            case Reports.EDI_REPORT:
              service = this.getEdiReport();
              break;
            case Reports.EDI_GROUP_REPORT:
              service = this.getEdiGroupReport();
              break;
            case Reports.EDI_ERROR_REPORT:
              service = this.getEdiErrorReport();
              break;
            case Reports.EDI_GROUP_ERROR_REPORT:
              service = this.getEdiGroupErrorReport();
              break;
            case Reports.SCI_REPORT:
              service = this.getSciReport();
              break;
            case Reports.SCI_ERROR:
              service = this.getSciErrorReport();
              break;
            default:
              break;
          }
          return service;
        }),
      )
      .subscribe();
  }

  /**
   * Used to get location Inventory Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getLocationInventoryReport() {
    return this.inventoryReportsService.getLocationInventoryReport().pipe(
      take(1),
      map((data) => {
        const locationInventory = data?.response?.locationInventory || [];
        if (locationInventory.length) {
          return this.reportUtils.exportCSVReport(
            locationInventory,
            INVENTORY.buttons[0].text,
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get Group Inventory Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getGroupInventoryReport() {
    return this.inventoryReportsService.getGroupInventoryReport().pipe(
      take(1),
      map((data) => {
        const groupInventory = data?.response?.groupInventory || [];
        if (groupInventory.length) {
          return this.reportUtils.exportCSVReport(
            groupInventory,
            INVENTORY.buttons[1].text,
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get Location Error Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getLocationErrorReport() {
    return this.errorReportsService.getLocationErrorReport().pipe(
      take(1),
      map((data) => {
        const locationError = data?.response?.errorReports || [];
        if (locationError.length) {
          return this.reportUtils.exportCSVReport(
            locationError,
            ERRORS.buttons[0].text,
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get Group Error Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getGroupErrorReport() {
    return this.errorReportsService.getGroupErrorReport().pipe(
      take(1),
      map((data) => {
        const groupError = data?.response?.errorReports || [];
        if (groupError.length) {
          return this.reportUtils.exportCSVReport(
            groupError,
            ERRORS.buttons[1].text,
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get EDI Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getEdiReport() {
    return this.ediReportsService.getEdiReport().pipe(
      take(1),
      map((ediReportResponse) => {
        const ediReport = ediReportResponse?.response?.ediReport || [];
        if (ediReport.length) {
          return this.reportUtils.exportCSVReport(
            ediReport,
            EDI.buttons[0].text,
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get EDI Group Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getEdiGroupReport() {
    return this.ediReportsService.getEdiGroupReport().pipe(
      take(1),
      map((ediGroupResponse) => {
        const ediGroupReport = ediGroupResponse?.response?.ediGroupReport || [];
        if (ediGroupReport.length) {
          return this.reportUtils.exportCSVReport(
            ediGroupReport,
            EDI.buttons[1].text,
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get EDI Error Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getEdiErrorReport() {
    return this.ediReportsService.getEdiErrorReport().pipe(
      take(1),
      map((ediErrorResponse) => {
        const ediErrorReport = ediErrorResponse?.response?.ediErrorReport || [];
        if (ediErrorReport.length) {
          return this.reportUtils.exportCSVReport(
            ediErrorReport,
            EDI.buttons[2].text,
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get EDI Group Error Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getEdiGroupErrorReport() {
    return this.ediReportsService.getGroupErrorReport().pipe(
      take(1),
      map((groupErrorResponse) => {
        const errorReports =
          groupErrorResponse?.response?.ediGroupErrorReport || [];
        if (errorReports.length) {
          return this.reportUtils.exportCSVReport(
            errorReports,
            EDI.buttons[3].text,
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get Sci Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getSciReport() {
    return this.sciReportService.getSciReport().pipe(
      take(1),
      map((sciReportResponse) => {
        if (!sciReportResponse) {
          return;
        }
        const sciReport = sciReportResponse?.response?.sciReport || [];
        if (sciReport.length) {
          return this.reportUtils.exportCSVReport(
            sciReport,
            SCI.buttons[0].text,
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  /**
   * Used to get SCI Error Report
   *
   * @private
   * @memberof ReportsComponent
   */
  private getSciErrorReport() {
    return this.sciReportService.getSciErrorReport().pipe(
      take(1),
      map((sciErrorResponse) => {
        const errorReports = sciErrorResponse?.response?.errorReports || [];
        if (errorReports.length) {
          return this.reportUtils.exportCSVReport(
            errorReports,
            SCI.buttons[1].text,
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }
}
