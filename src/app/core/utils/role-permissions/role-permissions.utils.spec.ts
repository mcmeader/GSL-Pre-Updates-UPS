import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { UserRoles } from '../../enums';
import {
  ReportCluster,
  Reports,
  Screens,
} from '../../enums/role-permissions.enum';
import { LocationProfile } from '../../models/admin';
import { LocationService } from '../../services/admin/location/location.service';
import { RolePermissionsUtils } from './role-permissions.utils';
describe('RolePermissionsUtils', () => {
  let utils: RolePermissionsUtils;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        RolePermissionsUtils,
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },
      ],
    });
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    utils = TestBed.inject(RolePermissionsUtils);
  });

  it('should be created', () => {
    expect(utils).toBeTruthy();
  });

  describe('showScreen', () => {
    it('should show HOME screen to the users', () => {
      const result = utils.showScreen(Screens.HOME, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show ADMIN screen to the users', () => {
      const result = utils.showScreen(Screens.ADMIN, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show ADMIN_SEARCH screen to the users', () => {
      const result = utils.showScreen(Screens.ADMIN_SEARCH, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show USER_ADMIN screen to the users', () => {
      const result = utils.showScreen(Screens.USER_ADMIN, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_ADMIN screen to the users', () => {
      const result = utils.showScreen(Screens.LOCATION_ADMIN, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_GROUP screen to the users', () => {
      const result = utils.showScreen(Screens.LOCATION_GROUP, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show ROUTE_ADMIN screen to the users', () => {
      const result = utils.showScreen(Screens.ROUTE_ADMIN, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    xit('should show DEVICE_ADMIN screen to the users with a byod location', () => {
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({
          location: { byodEnabled: true } as LocationProfile,
          groupCode: 'abc',
        }),
      );
      const result = utils.showScreen(Screens.DEVICE_ADMIN, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should NOT show DEVICE_ADMIN screen to users with a non-byod location', () => {
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({
          location: { byodEnabled: false } as LocationProfile,
          groupCode: 'abc',
        }),
      );
      const result = utils.showScreen(Screens.DEVICE_ADMIN, UserRoles.ADMIN);
      expect(result).toBeFalsy();
    });

    it('should show ADL screen to the users', () => {
      const result = utils.showScreen(Screens.ADL, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show BUILDING_SCAN_ADMIN screen to the users', () => {
      const result = utils.showScreen(
        Screens.BUILDING_SCAN_ADMIN,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show OPERATIONS screen to the users', () => {
      const result = utils.showScreen(Screens.OPERATIONS, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show ROUTE_SUMMARY screen to the users', () => {
      const result = utils.showScreen(Screens.ROUTE_SUMMARY, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });
    it('should show PICKUP_ASSIGNMENT screen to the users', () => {
      const result = utils.showScreen(
        Screens.PICKUP_ASSIGNMENT,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show EXCEPTIONS_GROUP screen to the users', () => {
      const result = utils.showScreen(
        Screens.EXCEPTIONS_GROUP,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show INTERCEPTS screen to the users', () => {
      const result = utils.showScreen(Screens.INTERCEPTS, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show BUILDING_SCAN_EXCEPTIONS screen to the users', () => {
      const result = utils.showScreen(
        Screens.BUILDING_SCAN_EXCEPTIONS,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show EXCEPTIONS screen to the users', () => {
      const result = utils.showScreen(Screens.EXCEPTIONS, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show PRINT_SHIPPING_LABEL screen to the users', () => {
      const result = utils.showScreen(
        Screens.PRINT_SHIPPING_LABEL,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show TRACKINGNUMBERSEARCH screen to the users', () => {
      const result = utils.showScreen(
        Screens.TRACKINGNUMBERSEARCH,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show REPORTS screen to the users', () => {
      const result = utils.showScreen(Screens.REPORTS, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show LOGOUT screen to the users', () => {
      const result = utils.showScreen(Screens.LOGOUT, UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should show / screen to the users', () => {
      const result = utils.showScreen('/', UserRoles.ADMIN);
      expect(result).toBeTruthy();
    });

    it('should not show for random screen to the users', () => {
      const result = utils.showScreen('random', UserRoles.ADMIN);
      expect(result).toBeFalsy();
    });
  });

  describe('showReports', () => {
    it('should show DRIVER_LOAD_REPORT report', () => {
      const result = utils.showReports(
        Reports.DRIVER_LOAD_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show DELIVERY_MANIFEST report', () => {
      const result = utils.showReports(
        Reports.DELIVERY_MANIFEST,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show PICKUP_MANIFEST report', () => {
      const result = utils.showReports(
        Reports.PICKUP_MANIFEST,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOAD_DISCREPANCY_REPORT report', () => {
      const result = utils.showReports(
        Reports.LOAD_DISCREPANCY_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show SEND_AGAIN report', () => {
      const result = utils.showReports(
        Reports.SEND_AGAIN,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show COD_OUT_FOR_DELIVERY report', () => {
      const result = utils.showReports(
        Reports.COD_OUT_FOR_DELIVERY,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show COD_RECONCILE report', () => {
      const result = utils.showReports(
        Reports.COD_RECONCILE,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show COD_RECONCILE_REPORT report', () => {
      const result = utils.showReports(
        Reports.COD_RECONCILE_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show COD_COLLECTED_CLEARED report', () => {
      const result = utils.showReports(
        Reports.COD_COLLECTED_CLEARED,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show GROUP_COD_EXTRACT report', () => {
      const result = utils.showReports(
        Reports.GROUP_COD_EXTRACT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });
    it('should show COD_OUTSTANDING report', () => {
      const result = utils.showReports(
        Reports.COD_OUTSTANDING,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show HANDOVER_SCAN_REPORT report', () => {
      const result = utils.showReports(
        Reports.HANDOVER_SCAN_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show EXCEPTION_PROCESSING_REPORT report', () => {
      const result = utils.showReports(
        Reports.EXCEPTION_PROCESSING_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show BUILDING_SCAN_EXPORT report', () => {
      const result = utils.showReports(
        Reports.BUILDING_SCAN_EXPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_SUMMARY report', () => {
      const result = utils.showReports(
        Reports.LOCATION_SUMMARY,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show GROUP_SUMMARY report', () => {
      const result = utils.showReports(
        Reports.GROUP_SUMMARY,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_INVENTORY report', () => {
      const result = utils.showReports(
        Reports.LOCATION_INVENTORY,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show GROUP_INVENTORY report', () => {
      const result = utils.showReports(
        Reports.GROUP_INVENTORY,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_ERROR_REPORT report', () => {
      const result = utils.showReports(
        Reports.LOCATION_ERROR_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show GROUP_ERROR_REPORT report', () => {
      const result = utils.showReports(
        Reports.GROUP_ERROR_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show AGED_PACKAGE_STATUS report', () => {
      const result = utils.showReports(
        Reports.AGED_PACKAGE_STATUS,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show RETAIL_ACTIVITY_REPORT report', () => {
      const result = utils.showReports(
        Reports.RETAIL_ACTIVITY_REPORT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show NON_UPS_BARCODE_EXTRACT report', () => {
      const result = utils.showReports(
        Reports.NON_UPS_BARCODE_EXTRACT,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show AGED_RETAIL_STATUS report', () => {
      const result = utils.showReports(
        Reports.AGED_RETAIL_STATUS,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show PACKAGE_NOT_FOUND report', () => {
      const result = utils.showReports(
        Reports.PACKAGE_NOT_FOUND,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_FORECAST report', () => {
      const result = utils.showReports(
        Reports.LOCATION_FORECAST,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show GROUP_FORECAST report', () => {
      const result = utils.showReports(
        Reports.GROUP_FORECAST,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_EDW report', () => {
      const result = utils.showReports(
        Reports.LOCATION_EDW,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should show GROUP_EDW report', () => {
      const result = utils.showReports(
        Reports.GROUP_EDW,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTruthy();
    });

    it('should not show for random report', () => {
      const result = utils.showReports(undefined, true, UserRoles.ADMIN);
      expect(result).toBeFalsy();
    });
  });

  describe('showReportGroup', () => {
    it('should show for ONROAD_OPERATIONS report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.ONROAD_OPERATIONS,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for CODS report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.CODS,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for EXCEPTIONS_REPORTS report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.EXCEPTIONS_REPORTS,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for SUMMARIES report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.SUMMARIES,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for INVENTORY report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.INVENTORY,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for ERRORS report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.ERRORS,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for OTHER report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.OTHER,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for IDO report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.IDO,
        true,
        UserRoles.ADMIN,
      );
      expect(result).toBeTrue();
    });

    it('should show for ONROAD_OPERATIONS report group', () => {
      const result = utils.showReportGroup(undefined, true, UserRoles.ADMIN);
      expect(result).toBeFalse();
    });
  });
});
