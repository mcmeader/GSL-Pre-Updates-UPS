import { Injectable } from '@angular/core';
import {
  ReportCluster,
  Reports,
} from 'src/app/core/enums/role-permissions.enum';
import { UserRoles } from '../../../enums/user-roles.enum';
import { LocationProfile } from '../../../models/admin/location-admin.model';

@Injectable({
  providedIn: 'root',
})
export class ReportsPermissionsUtils {
  showReports(
    report: Reports | undefined,
    role: UserRoles,
    location: LocationProfile | null | undefined,
    sciIndicator: number,
  ) {
    switch (report) {
      case Reports.ULD_EXTRACT:
        return (
          !!location?.configurations?.gslConfigurations?.uldExtractEnabled &&
          sciIndicator !== 1 &&
          (role === UserRoles.ADMIN ||
            role === UserRoles.GROUPADMIN ||
            role === UserRoles.GROUP_COORDINATOR ||
            role === UserRoles.GROUPMANAGER ||
            role === UserRoles.GROUP ||
            role === UserRoles.LOCMGR ||
            role === UserRoles.USER)
        );

      case Reports.OUTBOUND_EXTRACT:
      case Reports.OUTBOUND_SCAN:
      case Reports.MANIFEST:
      case Reports.LOCATION_INVENTORY:
      case Reports.GROUP_INVENTORY:
      case Reports.LOCATION_ERROR:
      case Reports.GROUP_ERROR:
      case Reports.REVENUE_RECOVERY_AUDIT:
      case Reports.INBOUND_EXTRACT:
      case Reports.WAREHOUSE_SCAN:
      case Reports.EXCEPTIONS_SCANS:
      case Reports.HEAVYGOODS_FORECAST:
        return (
          sciIndicator !== 1 &&
          (role === UserRoles.ADMIN ||
            role === UserRoles.GROUPADMIN ||
            role === UserRoles.GROUP_COORDINATOR ||
            role === UserRoles.GROUPMANAGER ||
            role === UserRoles.GROUP ||
            role === UserRoles.LOCMGR ||
            role === UserRoles.USER)
        );

      case Reports.EDI_REPORT:
      case Reports.EDI_GROUP_REPORT:
      case Reports.EDI_ERROR_REPORT:
      case Reports.EDI_GROUP_ERROR_REPORT:
        // NOT INCLUDED: USER
        return (
          !!location?.configurations?.customerConfigs?.customer &&
          sciIndicator !== 1 &&
          (role === UserRoles.ADMIN ||
            role === UserRoles.GROUPADMIN ||
            role === UserRoles.GROUP_COORDINATOR ||
            role === UserRoles.GROUPMANAGER ||
            role === UserRoles.GROUP ||
            role === UserRoles.LOCMGR)
        );

      case Reports.SCI_REPORT:
      case Reports.SCI_ERROR:
        // NOT INCLUDED: ALL ROLES WHEN SCI IS 0
        return sciIndicator !== 0;

      default:
        return false;
    }
  }

  showReportGroup(
    group: ReportCluster,
    role: UserRoles,
    location: LocationProfile | null | undefined,
    sciIndicator: number,
  ) {
    switch (group) {
      case ReportCluster.EDI:
        // NOT INCLUDED: USER
        return (
          !!location?.configurations?.customerConfigs?.customer &&
          sciIndicator !== 1 &&
          (role === UserRoles.ADMIN ||
            role === UserRoles.GROUPADMIN ||
            role === UserRoles.GROUP_COORDINATOR ||
            role === UserRoles.GROUPMANAGER ||
            role === UserRoles.GROUP ||
            role === UserRoles.LOCMGR)
        );

      case ReportCluster.POSTION_BASED:
      case ReportCluster.INVENTORY:
      case ReportCluster.ERRORS:
      case ReportCluster.REVENUE_RECOVERY:
      case ReportCluster.INBOUND:
      case ReportCluster.OTHER:
        return (
          sciIndicator !== 1 &&
          (role === UserRoles.ADMIN ||
            role === UserRoles.GROUPADMIN ||
            role === UserRoles.GROUP_COORDINATOR ||
            role === UserRoles.GROUPMANAGER ||
            role === UserRoles.GROUP ||
            role === UserRoles.LOCMGR ||
            role === UserRoles.USER)
        );

      case ReportCluster.SCI:
        // NOT INCLUDED: ALL ROLES WHEN SCI IS 0
        return sciIndicator !== 0;

      default:
        return false;
    }
  }
}
