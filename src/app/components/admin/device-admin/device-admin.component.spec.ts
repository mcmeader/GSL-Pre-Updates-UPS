import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { DeviceService } from 'src/app/core/services/admin/device/device.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { RolePermissionsUtils } from 'src/app/core/utils/role-permissions/role-permissions.utils';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { AddDeviceComponent } from './add-device/add-device.component';
import { DeleteDeviceComponent } from './delete-device/delete-device.component';
import { DeviceAdminComponent } from './device-admin.component';
import { ColumnIds } from './device-admin.constants';

describe('DeviceAdminComponent', () => {
  let fixture: ComponentFixture<DeviceAdminComponent>;
  let component: DeviceAdminComponent;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;
  let mockDeviceService: jasmine.SpyObj<DeviceService>;
  let mockDialog: jasmine.SpyObj<MatDialog>;
  let mockUser: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeviceAdminComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: DeviceService,
          useValue: jasmine.createSpyObj(DeviceService, [
            'getAllDevicesByLocation',
            'addDeviceByLocation',
            'editDeviceByLocation',
            'getDeviceById',
            'deleteDevice',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(DeviceService, ['getCurrentUser$']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'createTableColumn',
            'exportExcel',
            'searchFilter',
            'clearAllFilters',
            'createFilter',
            'updateBannerType',
          ]),
        },
        {
          provide: RolePermissionsUtils,
          useValue: jasmine.createSpyObj(RolePermissionsUtils, [
            'canAddEditDeleteDeviceAdmin',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeviceAdminComponent);
    component = fixture.componentInstance;

    mockDeviceService = TestBed.inject(
      DeviceService,
    ) as jasmine.SpyObj<DeviceService>;
    mockDeviceService.getDeviceById.and.returnValue(of());
    mockDeviceService.getAllDevicesByLocation.and.returnValue(of());

    mockDialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    mockDialog.open.and.returnValue({
      afterClosed: () => of(0),
    } as MatDialogRef<typeof component>);

    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;

    mockCommonUtils.createTableColumn.and.callThrough();

    mockUser = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUser.getCurrentUser$.and.returnValue(of(MOCK_USER));

    component.dataSource.data = [
      {
        employeeId: '',
        driverId: '',
        email: '',
        lastName: '',
        firstName: '',
        lastLoggedIn: '',
        insertTime: '',
        addedBy: '',
        os: '',
        buildVersion: '',
        model: '',
        enabled: false,
        id: 0,
        locationCode: '',
      },
    ];

    component.employeeIdData = {
      itemId: 'test employee Id',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.driverIdData = {
      itemId: 'test driver id',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.emailData = {
      itemId: 'test email data',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.lastNameData = {
      itemId: 'test last name',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.firstNameData = {
      itemId: 'test first name',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.lastUsedData = {
      itemId: 'test last used',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.addedByData = {
      itemId: 'test added by',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.addedData = {
      itemId: 'test added',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.osData = {
      itemId: 'test os data',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.buildData = {
      itemId: 'test build data',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.modelData = {
      itemId: 'test model data',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.enabledData = {
      itemId: 'test enabled data',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize user and devices on ngOnInit', () => {
      component.ngOnInit();

      expect(component.currentUser.loginId).toBe('1');
      expect(component.currentUserRole).toBe('ROLE_ADMIN');
      expect(component.userLocation).toBe('NJPAR1');
    });
  });

  describe('exportExcel', () => {
    it('should export Excel with proper arguments', () => {
      component.exportExcel();
      expect(mockCommonUtils.exportExcel).toHaveBeenCalled();
    });
  });

  describe('search', () => {
    it('should call searchFilter on search', () => {
      component.search();
      expect(mockCommonUtils.searchFilter).toHaveBeenCalled();
    });
  });

  describe('clearAllFilters', () => {
    it('should call clearAllFilters and reset sorting on clearAllFilters', () => {
      component.clearAllFilters();
      expect(mockCommonUtils.clearAllFilters).toHaveBeenCalled();
      expect(component.sortAddedAsc).toBeFalse();
      expect(component.sortLastUsedAsc).toBeFalse();
    });
  });

  describe('addDevice', () => {
    it('should open AddDeviceComponent on addDevice', () => {
      component.userLocation = 'LOC1';
      component.addDevice();

      expect(mockDialog.open).toHaveBeenCalledWith(AddDeviceComponent, {
        disableClose: true,
        data: {
          editMode: false,
          currLocation: component.userLocation,
        },
        width: '50vw',
      });
    });
  });

  xdescribe('editDevice', () => {
    it('should open AddDeviceComponent for editDevice and call editDeviceByLocation', () => {
      component.userLocation = 'LOC1';
      const device = {
        employeeId: '',
        driverId: 'D1',
        email: 'e@a.com',
        lastName: '',
        firstName: '',
        lastLoggedIn: '',
        insertTime: '',
        addedBy: '',
        os: '',
        buildVersion: '',
        model: 'M1',
        enabled: false,
        id: 1,
        locationCode: '',
      };
      component.editDevice(device);

      expect(mockDialog.open).toHaveBeenCalledWith(AddDeviceComponent, {
        disableClose: true,
        data: {
          editMode: true,
          currLocation: component.userLocation,
          editData: {},
        },
        width: '50vw',
      });
    });
  });

  describe('deleteDevice', () => {
    it('should open DeleteDeviceComponent', () => {
      component.deleteDevice({
        employeeId: '',
        driverId: 'D1',
        email: 'e@a.com',
        lastName: '',
        firstName: '',
        lastLoggedIn: '',
        insertTime: '',
        addedBy: '',
        os: '',
        buildVersion: '',
        model: 'M1',
        enabled: false,
        id: 1,
        locationCode: '',
      });

      expect(mockDialog.open).toHaveBeenCalledWith(DeleteDeviceComponent, {
        disableClose: true,
        data: {
          id: 1,
          driverId: 'D1',
          emailId: 'e@a.com',
          modelNo: 'M1',
        },
        width: '20rem',
      });
    });
  });

  describe('sortData', () => {
    it('should sort data ascending and descending', () => {
      component.sortData(ColumnIds.LAST_USED, true);
      expect(component.sortLastUsedAsc).toBeTrue();

      component.sortData(ColumnIds.ADDED, true);
      expect(component.sortAddedAsc).toBeTrue();
    });
  });
});
