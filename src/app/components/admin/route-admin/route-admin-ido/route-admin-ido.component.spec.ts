import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { MOCK_ROUTE_ADMIN_CONSTS } from 'src/app/core/models/admin';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { RouteService } from 'src/app/core/services/admin/route/route.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { AddRouteIdoComponent } from './add-route-ido/add-route-ido.component';
import { RouteAdminIdoComponent } from './route-admin-ido.component';
import { DISPLAY_TEXT } from './route-admin-ido.constants';

describe('RouteAdminIdoComponent ', () => {
  let component: RouteAdminIdoComponent;
  let fixture: ComponentFixture<RouteAdminIdoComponent>;
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, [
    'open',
    'closeAll',
  ]);
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let routeServiceSpy: jasmine.SpyObj<RouteService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RouteAdminIdoComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'filterColumnOnSelect',
            'createTableColumn',
            'createFilter',
            'exportExcel',
            'clearAllFilters',
            'searchFilter',
            'updateBannerType',
            'openWarningModal',
          ]),
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: RouteService,
          useValue: jasmine.createSpyObj(RouteService, [
            'getAllRoutes',
            'deleteRoute',
            'editRoute',
            'createRoute',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RouteAdminIdoComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_ROUTE_ADMIN_CONSTS;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: 'accept' }),
    } as MatDialogRef<typeof component>);
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    routeServiceSpy = TestBed.inject(
      RouteService,
    ) as jasmine.SpyObj<RouteService>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'TEST' }),
    );

    component.routeData = {
      itemId: 'test route',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.lbtData = {
      itemId: 'test lbt',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.optimizeData = {
      itemId: 'test route',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.locationStartData = {
      itemId: 'test route',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.currentLocation = MOCK_LOCATION_PROFILE;

    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => {
        return of({ button: BUTTON_CLICK.ACCEPT });
      },
    } as MatDialogRef<WarningModalComponent, unknown>);

    routeServiceSpy.getAllRoutes.and.returnValue(
      of({
        response: { routes: MOCK_ROUTE_ADMIN_CONSTS },
      }),
    );

    routeServiceSpy.createRoute.and.returnValue(
      of({
        response: { routes: MOCK_ROUTE_ADMIN_CONSTS },
      }),
    );

    routeServiceSpy.deleteRoute.and.returnValue(
      of({
        response: { routes: MOCK_ROUTE_ADMIN_CONSTS },
      }),
    );

    routeServiceSpy.editRoute.and.returnValue(
      of({
        response: { routes: MOCK_ROUTE_ADMIN_CONSTS },
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('mapStringToStatusOption', () => {
    it('should properly map BE 0 and 1 values to false and true', () => {
      const testRoutes = MOCK_ROUTE_ADMIN_CONSTS[0];
      testRoutes.is_optimizeroute = true;
      testRoutes.break_exist = true;
      expect(
        component.mapStringToStatusOption([MOCK_ROUTE_ADMIN_CONSTS[0]]),
      ).toEqual([testRoutes]);
    });
  });

  describe('mapStatusOptionToString', () => {
    it('should properly map boolean values to strings for BE call', () => {
      const testRoutes = MOCK_ROUTE_ADMIN_CONSTS[0];
      testRoutes.is_optimizeroute = true;
      testRoutes.break_exist = true;
      expect(component.mapStatusOptionToString(testRoutes)).toEqual(
        MOCK_ROUTE_ADMIN_CONSTS[0],
      );
    });
  });

  describe('clearAllFilters', () => {
    it('should set filter values to null and clear dropdown value', () => {
      component.resetSelectDropdowns.next(false);
      component.clearAllFilters();
      expect(component.routeData.formControl.value).toEqual('');
      expect(component.lbtData.formControl.value).toEqual('');
      expect(component.optimizeData.ids).toEqual([]);
      expect(component.locationStartData.ids).toEqual([]);
      expect(component.resetSelectDropdowns.value).toBeTrue();
    });
  });

  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [component.routeData, component.lbtData],
        component.dataSource,
        [component.optimizeData, component.locationStartData],
      );
    });
  });

  describe('onStatusChange', () => {
    it('should set fields id value to the passed in value and call common utils searchFilter', () => {
      component.onStatusChange(true, component.optimizeData);
      expect(component.optimizeData.ids[0]).toBeTrue();
      expect(component.optimizeData.ids.length).toEqual(1);
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [component.routeData, component.lbtData],
        component.dataSource,
        [component.optimizeData, component.locationStartData],
      );
    });

    it('should set fields id value to the passed in array value and call common utils searchFilter', () => {
      component.onStatusChange(
        [
          {
            id: 'test',
            selected: true,
          },
        ],
        component.optimizeData,
      );
      expect(component.optimizeData.ids[0]).toEqual({
        id: 'test',
        selected: true,
      });
      expect(component.optimizeData.ids.length).toEqual(1);
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [component.routeData, component.lbtData],
        component.dataSource,
        [component.optimizeData, component.locationStartData],
      );
    });
  });

  describe('addRoute', () => {
    it('should open AddRoute component with correct width', () => {
      component.addRoute();
      expect(mockDialog.open).toHaveBeenCalledWith(AddRouteIdoComponent, {
        width: '62.5rem',
        disableClose: true,
        data: [null, false, component.currentLocation],
      });
    });
  });

  describe('editRoute', () => {
    it('should open AddRoute component with correct width and pass in the correct data', () => {
      component.dataSource.data = MOCK_ROUTE_ADMIN_CONSTS;

      component.editRoute(MOCK_ROUTE_ADMIN_CONSTS[0]);

      expect(mockDialog.open).toHaveBeenCalledWith(AddRouteIdoComponent, {
        width: '62.5rem',
        disableClose: true,
        data: { data: MOCK_ROUTE_ADMIN_CONSTS[0], isEdit: true },
      });
    });
  });

  describe('removeRoute', () => {
    it('should close the dialog and delete data upon clicking yes', () => {
      const expectedBody = DISPLAY_TEXT.DELETE_MODAL.BODY;
      component.dataSource.data[1] = MOCK_ROUTE_ADMIN_CONSTS[0];
      component.removeRoute(MOCK_ROUTE_ADMIN_CONSTS[0]);
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: DISPLAY_TEXT.DELETE_MODAL.HEADER,
        body: expectedBody,
        extraText: MOCK_ROUTE_ADMIN_CONSTS[0].route_id,
      });
    });
  });

  describe('exportExcel', () => {
    it('should export excel', () => {
      component.exportExcel();
      expect(commonUtilSpy.exportExcel).toHaveBeenCalled();
    });
  });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.routeData.formControl.setValue('');
      component.lbtData.formControl.setValue('');
      expect(component.isFilterEnabled).toBeFalse();
    });
    it('should enable filter if any text fields are not empty', () => {
      component.routeData.formControl.setValue('');
      component.lbtData.formControl.setValue('');
      const num = Math.ceil(Math.random() * 4);
      switch (num) {
        case 1:
          component.routeData.formControl.setValue('1');
          break;
        case 2:
          component.lbtData.formControl.setValue('1');
          break;
        case 3:
          component.optimizeData.ids = [{ id: '1', selected: true }];
          break;
        case 4:
          component.locationStartData.ids = [{ id: '1', selected: true }];
          break;
      }
      expect(component.isFilterEnabled).toBeTrue();
    });
  });
});
