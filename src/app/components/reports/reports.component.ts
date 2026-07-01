import { ComponentType } from '@angular/cdk/overlay';
import {
  Component,
  DestroyRef,
  inject,
  OnInit,
  viewChild,
  ViewContainerRef,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { ReportCluster, Reports } from '@enums/role-permissions.enum';
import { UserRoles } from '@enums/user-roles.enum';
import { IonCol, IonGrid, IonRow } from '@ionic/angular/standalone';
import { CurrentLocation } from '@models/admin/location-admin.model';
import { AgedRetailStatus } from '@models/reports/reports.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { SortCodeService } from '@services/common/sort-code/sort-code.service';
import { EdiReportsService } from '@services/reports/edi/edi-reports.service';
import { ErrorReportsService } from '@services/reports/error/error-reports.service';
import { InventoryReportsService } from '@services/reports/inventory/inventory-reports.service';
import { SciReportService } from '@services/reports/sci/sci-report.service';
import { CommonUtils } from '@utils/common/common.utils';
import { ReportsPermissionsUtils } from '@utils/permissions/reports-permissions/reports-permissions.utils';
import { UserProfilePermissionUtils } from '@utils/permissions/user-profile-permissions/user-profile-permissions.utils';
import { ReportsUtils } from '@utils/reports/reports.utils';
import { map, mergeMap, Observable, take } from 'rxjs';
import { BANNER_TYPE } from '../banner/banner.constants';
import { WarehouseScanComponent } from '../inbound/warehouse-scan/warehouse-scan.component';
import { ReportButtonGroupComponent } from './report-button-group/report-button-group.component';
import { InboundExtractComponent } from './report-popups/inbound/inbound-extract/inbound-extract.component';
import { ExceptionsScansComponent } from './report-popups/other/exceptions-scans/exceptions-scans.component';
import { HeavygoodsForecastComponent } from './report-popups/other/heavygoods-forecast/heavygoods-forecast.component';
import { ManifestComponent } from './report-popups/position-based/manifest/manifest.component';
import { OutboundExtractComponent } from './report-popups/position-based/outbound-extract/outbound-extract.component';
import { OutboundScanComponent } from './report-popups/position-based/outbound-scan/outbound-scan.component';
import { UldExtractComponent } from './report-popups/position-based/uld-extract/uld-extract.component';
import { RevenueRecoveryAuditComponent } from './report-popups/revenue-recovery/revenue-recovery-audit/revenue-recovery-audit.component';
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
  imports: [IonCol, IonGrid, IonRow, ReportButtonGroupComponent],
})
export class ReportsComponent implements OnInit {
  readonly roleUtils = inject(UserProfilePermissionUtils);
  readonly reportPermissionsUtils = inject(ReportsPermissionsUtils);
  private readonly _sortCodeService = inject(SortCodeService);
  private readonly commonUtils = inject(CommonUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  private readonly ediReportsService = inject(EdiReportsService);
  private readonly errorReportsService = inject(ErrorReportsService);
  private readonly inventoryReportsService = inject(InventoryReportsService);
  private readonly locationService = inject(LocationService);
  private readonly reportUtils = inject(ReportsUtils);
  private readonly sciReportService = inject(SciReportService);
  private readonly userService = inject(UserService);

  readonly pdfContainer = viewChild.required('pdfContainer', {
    read: ViewContainerRef,
  });

  readonly AGED_RETAIL_STATUS_PDF_REPORT = AGED_RETAIL_STATUS_PDF_REPORT;
  readonly CONSTS = CONSTS;
  readonly REPORT_BUTTON_GROUPS = REPORT_BUTTON_GROUPS;
  readonly REPORTS = Reports;
  readonly SCI_REPORTS = SCI;

  readonly ReportCluster = ReportCluster;
  agedRetailStatusReport!: AgedRetailStatus[];
  currentLocation!: CurrentLocation;
  isIDO!: boolean;
  locationCode!: string;
  userRole!: UserRoles;
  sciIndicator = 0;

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

  buttonGroupClick($event: ReportButton): void {
    if ($event.downloadOnly) {
      this.handleDownloadOnlyButtons($event);
    } else {
      this.openModal($event.enum);
    }
  }

  openModal(buttonType: Reports | undefined): void {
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

  private getEdiErrorReport(): Observable<any> {
    return this.ediReportsService.getEdiErrorReport().pipe(
      take(1),
      map((ediErrorResponse) => {
        const ediErrorReport = ediErrorResponse?.response?.ediErrorReport || [];
        if (ediErrorReport.length) {
          return this.reportUtils.exportCSVReport(
            ediErrorReport,
            EDI.buttons[2]?.text ?? '',
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getEdiGroupErrorReport(): Observable<any> {
    return this.ediReportsService.getGroupErrorReport().pipe(
      take(1),
      map((groupErrorResponse) => {
        const errorReports =
          groupErrorResponse?.response?.ediGroupErrorReport || [];
        if (errorReports.length) {
          return this.reportUtils.exportCSVReport(
            errorReports,
            EDI.buttons[3]?.text ?? '',
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getEdiGroupReport(): Observable<any> {
    return this.ediReportsService.getEdiGroupReport().pipe(
      take(1),
      map((ediGroupResponse) => {
        const ediGroupReport = ediGroupResponse?.response?.ediGroupReport || [];
        if (ediGroupReport.length) {
          return this.reportUtils.exportCSVReport(
            ediGroupReport,
            EDI.buttons[1]?.text ?? '',
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getEdiReport(): Observable<any> {
    return this.ediReportsService.getEdiReport().pipe(
      take(1),
      map((ediReportResponse) => {
        const ediReport = ediReportResponse?.response?.ediReport || [];
        if (ediReport.length) {
          return this.reportUtils.exportCSVReport(
            ediReport,
            EDI.buttons[0]?.text ?? '',
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getGroupErrorReport(): Observable<any> {
    return this.errorReportsService.getGroupErrorReport().pipe(
      take(1),
      map((data) => {
        const groupError = data?.response?.errorReports || [];
        if (groupError.length) {
          return this.reportUtils.exportCSVReport(
            groupError,
            ERRORS.buttons[1]?.text ?? '',
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getGroupInventoryReport(): Observable<any> {
    return this.inventoryReportsService.getGroupInventoryReport().pipe(
      take(1),
      map((data) => {
        const groupInventory = data?.response?.groupInventory || [];
        if (groupInventory.length) {
          return this.reportUtils.exportCSVReport(
            groupInventory,
            INVENTORY.buttons[1]?.text ?? '',
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getLocationErrorReport(): Observable<any> {
    return this.errorReportsService.getLocationErrorReport().pipe(
      take(1),
      map((data) => {
        const locationError = data?.response?.errorReports || [];
        if (locationError.length) {
          return this.reportUtils.exportCSVReport(
            locationError,
            ERRORS.buttons[0]?.text ?? '',
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getLocationInventoryReport(): Observable<any> {
    return this.inventoryReportsService.getLocationInventoryReport().pipe(
      take(1),
      map((data) => {
        const locationInventory = data?.response?.locationInventory || [];
        if (locationInventory.length) {
          return this.reportUtils.exportCSVReport(
            locationInventory,
            INVENTORY.buttons[0]?.text ?? '',
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getSciErrorReport(): Observable<any> {
    return this.sciReportService.getSciErrorReport().pipe(
      take(1),
      map((sciErrorResponse) => {
        const errorReports = sciErrorResponse?.response?.errorReports || [];
        if (errorReports.length) {
          return this.reportUtils.exportCSVReport(
            errorReports,
            SCI.buttons[1]?.text ?? '',
            null,
            null,
            false,
          );
        }

        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getSciReport(): Observable<any> {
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
            SCI.buttons[0]?.text ?? '',
            null,
            null,
            false,
          );
        }
        this.commonUtils.updateBannerType(BANNER_TYPE.NO_DATA_AVAILABLE);
      }),
    );
  }

  private getSortCodes(): void {
    this._sortCodeService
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

  private handleDownloadOnlyButtons(buttonType: ReportButton): void {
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
}
