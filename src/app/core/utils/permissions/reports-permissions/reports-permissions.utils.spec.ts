import { TestBed } from '@angular/core/testing';

import { UserRoles } from 'src/app/core/enums';
import {
  ReportCluster,
  Reports,
  Screens,
} from 'src/app/core/enums/role-permissions.enum';
import { RolePermissionsUtils } from './reports-permissions.utils';

describe('RolePermissionsUtils', () => {
  let utils: RolePermissionsUtils;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    utils = TestBed.inject(RolePermissionsUtils);
  });

  it('should be created', () => {
    expect(utils).toBeTruthy();
  });

  describe('showScreen', () => {
    it('should show ADMIN screen to the users', () => {
      const result = utils.showScreen(Screens.ADMIN, UserRoles.ADMIN, null, 0);
      expect(result).toBeTruthy();
    });

    it('should show USER_ADMIN screen to the users', () => {
      const result = utils.showScreen(
        Screens.USER_ADMIN,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_ADMIN screen to the users', () => {
      const result = utils.showScreen(
        Screens.LOCATION_ADMIN,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_ADMIN screen to the users', () => {
      const result = utils.showScreen(
        Screens.LOCATION_ADMIN,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show LOCATION_GROUP screen to the users', () => {
      const result = utils.showScreen(
        Screens.LOCATION_GROUP,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show MAINTENANCE screen to the users', () => {
      const result = utils.showScreen(
        Screens.MAINTENANCE,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show ARRIVE_DEPART screen to the users', () => {
      const result = utils.showScreen(
        Screens.ARRIVE_DEPART,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show REVENUE_RECOVERY screen to the users', () => {
      const result = utils.showScreen(
        Screens.REVENUE_RECOVERY,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show ENHANCED_INBOUND_SCAN screen to the users', () => {
      const result = utils.showScreen(
        Screens.ENHANCED_INBOUND_SCAN,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show INBOUND screen to the users', () => {
      const result = utils.showScreen(
        Screens.INBOUND,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show END_OUTBOUND_SCAN screen to the users', () => {
      const result = utils.showScreen(
        Screens.END_OUTBOUND_SCAN,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show ACTIVE_CARRY_OVER_LOADS screen to the users', () => {
      const result = utils.showScreen(
        Screens.ACTIVE_CARRY_OVER_LOADS,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show OPERATIONS screen to the users', () => {
      const result = utils.showScreen(
        Screens.OPERATIONS,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should hide REPROCESS_CVIS screen to the users', () => {
      const result = utils.showScreen(
        Screens.REPROCESS_CVIS,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeFalsy();
    });

    it('should show REPORTS screen to the users', () => {
      const result = utils.showScreen(
        Screens.REPORTS,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show DASHBOARD screen to the users', () => {
      const result = utils.showScreen(
        Screens.DASHBOARD,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show TRACKINGNUMBERSEARCH screen to the users', () => {
      const result = utils.showScreen(
        Screens.TRACKINGNUMBERSEARCH,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });
  });

  describe('showReports', () => {
    it('should show ULD_EXTRACT report', () => {
      const result = utils.showReports(
        Reports.ULD_EXTRACT,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show OUTBOUND_EXTRACT report', () => {
      const result = utils.showReports(
        Reports.OUTBOUND_EXTRACT,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });

    it('should show EDI_REPORT report', () => {
      const result = utils.showReports(
        Reports.EDI_REPORT,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTruthy();
    });
  });

  describe('showReportGroup', () => {
    it('should show for POSTION_BASED report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.POSTION_BASED,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTrue();
    });
    it('should show for EDI report group', () => {
      const result = utils.showReportGroup(
        ReportCluster.EDI,
        UserRoles.ADMIN,
        null,
        0,
      );
      expect(result).toBeTrue();
    });
  });
});
