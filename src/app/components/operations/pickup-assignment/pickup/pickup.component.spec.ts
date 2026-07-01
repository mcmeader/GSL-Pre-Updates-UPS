import { EventEmitter, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BehaviorSubject, of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { MOCK_ROUTE_ADMIN_CONSTS } from 'src/app/core/models/admin';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import {
  AddOnDemandPickupRequest,
  AddOnDemandPickupResponse,
} from 'src/app/core/models/operations/operations-on-demand-pickup.model';
import {
  OperationsPickup,
  SaveScheduledPickupRequest,
  SaveScheduledPickupResponse,
} from 'src/app/core/models/operations/operations-pickup.model';
import { RouteService } from 'src/app/core/services/admin/route/route.service';
import { PickupAssignmentsService } from 'src/app/core/services/operations/pickup-assignments/pickup-assignments.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { OnDemandPickupComponent } from './on-demand-pickup/on-demand-pickup.component';
import {
  MOCK_EDIT_ON_DEMAND_PICKUP_REQUEST,
  MOCK_ON_DEMAND_PICKUP_REQUEST,
} from './on-demand-pickup/on-demand-pickup.constants';
import { PickupComponent } from './pickup.component';
import {
  MOCK_DATA,
  MOCK_ONDEMAND_PICKUP_DATA,
  MOCK_SCHEDULED_PICKUP_DATA,
  STOP_TYPES,
} from './pickup.constants';
import { ScheduledPickupComponent } from './scheduled-pickup/scheduled-pickup.component';
import { MOCK_SCHEDULED_PICKUP_REQUEST } from './scheduled-pickup/scheduled-pickup.constants';

describe('PickupComponent', () => {
  let component: PickupComponent;
  let fixture: ComponentFixture<PickupComponent>;
  let mockPickupData: OperationsPickup[];
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let pickupAssignmentsServiceSpy: jasmine.SpyObj<PickupAssignmentsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let routeServiceSpy: jasmine.SpyObj<RouteService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  const mockScheduledPickupResponse: SaveScheduledPickupResponse = {
    code: 200,
    status: 'success',
    message: 'success',
    response: { id: 1 },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PickupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'selectAllForCheckedColumn',
            'createTableColumn',
            'createFilter',
            'searchFilter',
            'clearAllFilters',
            'updateBannerType',
            'updateLoadingModal',
            'exportArrayToExcel',
            'exportExcel',
          ]),
        },
        {
          provide: PickupAssignmentsService,
          useValue: jasmine.createSpyObj(PickupAssignmentsService, [
            'getOnDemandPickups',
            'getScheduledPickups',
            'assignReassign',
            'saveScheduledPickup',
            'editOnDemandPickup',
          ]),
        },
        {
          provide: RouteService,
          useValue: jasmine.createSpyObj(RouteService, ['getAllRoutes']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    mockPickupData = MOCK_DATA;
    fixture = TestBed.createComponent(PickupComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<typeof component>);

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    matDialogSpy.open.and.returnValue({
      afterClosed: () =>
        of({
          request: MOCK_ON_DEMAND_PICKUP_REQUEST,
          shipperPrn: 'test',
        }),
    } as MatDialogRef<typeof component>);

    pickupAssignmentsServiceSpy = TestBed.inject(
      PickupAssignmentsService,
    ) as jasmine.SpyObj<PickupAssignmentsService>;
    pickupAssignmentsServiceSpy.getOnDemandPickups.and.returnValue(
      of(MOCK_ONDEMAND_PICKUP_DATA),
    );
    pickupAssignmentsServiceSpy.assignReassign.and.returnValue(
      of({ code: 200, status: 'Success', message: 'Route updated' }),
    );
    pickupAssignmentsServiceSpy.saveScheduledPickup.and.returnValue(
      of({ code: 200, status: 'Success', message: 'Scheduled Pickup saved' }),
    );
    pickupAssignmentsServiceSpy.editOnDemandPickup.and.returnValue(
      of({ code: 200, status: 'Success', message: 'ONDemand Pickup saved' }),
    );

    routeServiceSpy = TestBed.inject(
      RouteService,
    ) as jasmine.SpyObj<RouteService>;

    routeServiceSpy.getAllRoutes.and.returnValue(
      of({
        response: {
          routes: MOCK_ROUTE_ADMIN_CONSTS,
        },
      }),
    );

    pickupAssignmentsServiceSpy.getScheduledPickups.and.returnValue(
      of(MOCK_SCHEDULED_PICKUP_DATA),
    );
    component.pickupData$ = of(mockPickupData);
    component.resetClick = new BehaviorSubject<boolean>(false);
    component.exportExcelEvent = new BehaviorSubject<boolean>(false);
    component.addPickupEvent = new EventEmitter<{
      response: SaveScheduledPickupResponse | AddOnDemandPickupResponse;
      data: SaveScheduledPickupRequest | AddOnDemandPickupRequest;
    }>();
    component.dataSource.data = mockPickupData;
    component.summaryRoutes = ['KKK'];
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOninit', () => {
    it('should get summary routes', () => {
      component.ngOnInit();
      expect(component.summaryRoutes[0]).toBe('KKK');
    });
  });

  describe('routeStatusChanged', () => {
    it('should update route status', () => {
      component.routeStatusData.searchResults = [
        { id: 'Assigned', selected: false },
        { id: 'Unassigned', selected: true },
      ];

      component.routeStatusChanged();
      expect(component.routeStatusData.searchResults[0].id).toBe('Assigned');
    });
  });

  describe('onAllRouteSelect', () => {
    it('should select all options', () => {
      component.onAllRouteSelect(false);
      expect(component.routeStatusData.checkAllIds).toBeFalse();
    });
  });

  describe('clearAllFilters', () => {
    it('should set filter values to null', () => {
      component.routeData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.IDOsuggestionData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.shipperPrnData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.streetAddressData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.cityData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.postalData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.readyTimeData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.commitTimeData = {
        formControl: new FormControl(''),
      } as TableColumn;

      component.completeTimeData = {
        formControl: new FormControl(''),
      } as TableColumn;

      fixture.detectChanges();
      component.clearAllFilters();
      expect(component.routeData.formControl.value).toBe('');
      expect(component.IDOsuggestionData.formControl.value).toBe('');
      expect(component.shipperPrnData.formControl.value).toBe('');
      expect(component.streetAddressData.formControl.value).toBe('');
      expect(component.cityData.formControl.value).toBe('');
      expect(component.postalData.formControl.value).toBe('');
    });
  });

  describe('exportExcel', () => {
    it('should export excel', () => {});
  });

  describe('assignReassignRoute', () => {
    it('should assign reassign route when attempted', () => {
      component.assignReassignOrderNumber = 'A32132132';
      component.assignReassignRoute();
      expect(pickupAssignmentsServiceSpy.assignReassign).toHaveBeenCalled();
    });
  });

  describe('onStatusChangeForDropdowns', () => {
    it('should change dropdown status', () => {
      spyOn(component, 'search');
      const event = ['1'];
      const field: TableColumn = {
        itemId: '1',
        ids: [],
        formControl: new FormControl(''),
        checkAllIds: true,
      };

      component.onStatusChangeForDropdowns(event, field);

      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('reassignRoute', () => {
    it('should reassign the route', () => {
      component.reassignRoute(mockPickupData[0]);
      expect(mockPickupData[0].isRouteAssigned).toBeFalse();
    });
  });

  it('should call ngOnChanges and check dataSource', () => {
    const mockData = {
      pickupData$: {
        previousValue: [],
        firstChange: false,
        currentValue: of(mockPickupData),
        isFirstChange: () => false,
      },
    };
    fixture.detectChanges();
    component.ngOnChanges(mockData);
    expect(component.originalData).toEqual(mockPickupData);
  });

  it('should call resetClick and clear all filter', fakeAsync(() => {
    const clearFilter = spyOn(component, 'clearAllFilters');

    component.resetClick.next(true);
    tick(100);
    expect(clearFilter).toHaveBeenCalled();
  }));

  it('should call exportExcelEvent and exportExcel file', fakeAsync(() => {
    const exportExcel = spyOn(component, 'exportExcel');

    component.exportExcelEvent.next(true);
    tick(100);
    expect(exportExcel).toHaveBeenCalled();
  }));

  it('should call exportExcelEvent and throw error when download failed ', fakeAsync(() => {
    component.exportExcelEvent.error('Something wrong');
    tick(100);

    expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
      BANNER_TYPE.DOWNLOAD_UNSUCCESSFUL,
    );
  }));

  describe('openScheduledPickup', () => {
    it('should open the ScheduledPickup Component with the correct data', () => {
      component.openScheduledPickup(mockPickupData[0]);
      expect(matDialogSpy.open).toHaveBeenCalledWith(ScheduledPickupComponent, {
        disableClose: true,
        minWidth: '66.75rem',
        minHeight: '37.5rem',
        data: {
          data: MOCK_SCHEDULED_PICKUP_DATA,
          orderNumber: 'A32132132',
          routes: component.summaryRoutes,
          id: 1233,
          status: 'Active',
          IDOsuggestion: '213',
          packageType: 'PKG',
          countryCode: 'CA',
          isIdoEnabled: true,
        },
      });
    });
  });

  describe('openOnDemandPickup', () => {
    xit('should open the OnDemandPickup Component with the correct data', () => {
      component.openOnDemandPickup(mockPickupData[0]);
      expect(matDialogSpy.open).toHaveBeenCalledWith(OnDemandPickupComponent, {
        disableClose: true,
        minWidth: '66.75rem',
        minHeight: '37.5rem',
        data: {
          data: MOCK_ONDEMAND_PICKUP_DATA,
          status: 'Active',
          IDOsuggestion: '213',
          packageType: 'PKG',
          countryCode: 'CA',
        },
      });
    });

    describe('convertToTableFormat', () => {
      it('should convert data to the table format', () => {
        const data = {
          request: MOCK_EDIT_ON_DEMAND_PICKUP_REQUEST,
          shipperPrn: 'A32132132',
        };
        component.convertToTableFormat(data);
        expect(component.dataSource.data[0].city).toBe('STANCHEL');
      });
    });
  });

  describe('convertToOperationPickup', () => {
    it('should convert to accurate data structure for onDemand', () => {
      spyOn(component, 'convertOnDemandPickupData');
      component.convertToOperationPickup(
        MOCK_ON_DEMAND_PICKUP_REQUEST,
        mockScheduledPickupResponse,
      );
      expect(component.convertOnDemandPickupData).toHaveBeenCalled();
    });

    it('should convert to accurate data structure for pickup', () => {
      spyOn(component, 'convertScheduledData');
      component.convertToOperationPickup(
        MOCK_SCHEDULED_PICKUP_REQUEST,
        mockScheduledPickupResponse,
      );
      expect(component.convertScheduledData).toHaveBeenCalled();
    });

    it('should not convert when null', () => {
      const result = component.convertToOperationPickup(
        {} as SaveScheduledPickupRequest | AddOnDemandPickupRequest,
        {} as SaveScheduledPickupResponse,
      );
      expect(result).toEqual({} as OperationsPickup);
    });
  });

  describe('convertScheduledData', () => {
    xit('should convert scheduled data', () => {
      const result = component.convertScheduledData(
        MOCK_SCHEDULED_PICKUP_REQUEST,
        { response: { id: 1 } } as SaveScheduledPickupResponse,
      );
      expect(result).toEqual({
        route: 'AD2',
        stopType: 'Scheduled',
        customerName: 'Michael',
        streetAddress: 'PF road Dunder Miflin SF , Suite 1 , Floor 2',
        city: 'Scranton',
        province: 'PA',
        postal: '01234',
        readyTime: '15:00',
        commitTime: '17:00',
        completeTime: '17:00',
        isRouteAssigned: true,
        id: 1,
        IDOsuggestion: '',
        status: '',
        packageType: '',
        shipperPrn: '12345',
        countryCode: '',
      } as OperationsPickup);
    });

    it('should convert scheduled data with null details', () => {
      MOCK_SCHEDULED_PICKUP_REQUEST.schedulePickup.customerInfo = {
        shipperNo: '12345',
        customerName: 'Michael',
        contactName: 'Scott',
        contactNumber: '1234567890',
        streetAddress: '',
        prefix: '',
        streetName: '',
        suffix: '',
        suite: '',
        floor: '',
        cityTown: 'Scranton',
        province: 'PA',
        postalCode: '01234',
        latitude: '1.1.10',
        longitude: '1.1.10',
      };
      const result = component.convertScheduledData(
        MOCK_SCHEDULED_PICKUP_REQUEST,
        { response: { id: 1 } } as SaveScheduledPickupResponse,
      );
      expect(result).toEqual({
        route: 'AD2',
        stopType: 'Scheduled',
        customerName: 'Michael',
        streetAddress: '     ',
        city: 'Scranton',
        province: 'PA',
        postal: '01234',
        readyTime: '15:00',
        commitTime: '17:00',
        completeTime: '17:00',
        isRouteAssigned: true,
        id: 1,
        IDOsuggestion: '',
        status: '',
        packageType: '',
        shipperPrn: '12345',
        countryCode: '',
      } as OperationsPickup);
    });
  });

  describe('convertOnDemandPickupData', () => {
    it('should convert onDemand data', () => {
      const onDemandPickupRequest: AddOnDemandPickupRequest = {
        onDemand: 'true',
        startDate: '01/01/2012',
        shippingNumber: '1234',
        customerName: '1234',
        contactName: '1234',
        phoneNumber: '1234',
        streetAddress: '1234',
        streetName: 'test',
        streetType: 'ST',
        politicalDivision1: '12345',
        politicalDivision2: 'PE',
        streetPrefix: 'PR',
        streetSuffix: 'SU',
        room: '5',
        floor: '10',
      } as AddOnDemandPickupRequest;

      const result = component.convertOnDemandPickupData(onDemandPickupRequest);
      expect(result).toEqual({
        route: undefined,
        stopType: 'OnDemand',
        customerName: '1234',
        streetAddress: 'PR 1234 test  ST SU , Suite 5 , Floor 10',
        city: 'PE',
        province: '12345',
        postal: undefined,
        readyTime: undefined,
        commitTime: undefined,
        completeTime: undefined,
        isRouteAssigned: false,
        id: 0,
        IDOsuggestion: '',
        status: '',
        packageType: '',
        shipperPrn: undefined,
        countryCode: '',
      } as unknown as OperationsPickup);
    });

    it('should convert onDemand data with some null values', () => {
      const onDemandPickupRequest: AddOnDemandPickupRequest = {
        onDemand: 'true',
        startDate: '01/01/2012',
        shippingNumber: '1234',
        customerName: '1234',
        contactName: '1234',
        phoneNumber: '1234',
        politicalDivision1: '12345',
        politicalDivision2: 'PE',
      } as AddOnDemandPickupRequest;

      const result = component.convertOnDemandPickupData(onDemandPickupRequest);
      expect(result).toEqual({
        route: undefined,
        stopType: 'OnDemand',
        customerName: '1234',
        streetAddress: '      ',
        city: 'PE',
        province: '12345',
        postal: undefined,
        readyTime: undefined,
        commitTime: undefined,
        completeTime: undefined,
        isRouteAssigned: false,
        id: 0,
        IDOsuggestion: '',
        status: '',
        packageType: '',
        shipperPrn: undefined,
        countryCode: '',
      } as unknown as OperationsPickup);
    });
  });

  describe('sortDataSource', () => {
    it('should sort the data for route in ascending order', () => {
      spyOn(component.dataSource, '_updateChangeSubscription');
      component.sortDataSource('asc');
      expect(component.dataSource._updateChangeSubscription).toHaveBeenCalled();
    });

    it('should put unassigned routes on the top', () => {
      component.dataSource.data = [
        {
          id: 1233,
          route: '123',
          customerName: 'abc',
          province: 'test',
          stopType: STOP_TYPES[0].id,
          IDOsuggestion: '213',
          status: 'Active',
          packageType: 'PKG',
          shipperPrn: 'A32132132',
          streetAddress: '123 Random Street',
          addressCorrected: false,
          city: 'Scranton',
          postal: '12345',
          readyTime: '00:00',
          commitTime: '00:00',
          completeTime: '00:00',
          isRouteAssigned: false,
          countryCode: 'CA',
        },
        {
          id: 123,
          route: '',
          stopType: STOP_TYPES[1].id,
          customerName: 'abc2',
          province: 'test2',
          IDOsuggestion: '212',
          status: 'Inactive',
          packageType: 'Letter',
          shipperPrn: 'A321332132',
          streetAddress: '456 Random Street',
          addressCorrected: true,
          city: 'New York',
          postal: '22335',
          readyTime: '10:00',
          commitTime: '20:00',
          completeTime: '30:00',
          isRouteAssigned: true,
          countryCode: 'CA',
        },
      ];

      spyOn(component.dataSource, '_updateChangeSubscription');
      component.sortDataSource('asc');
      expect(component.dataSource._updateChangeSubscription).toHaveBeenCalled();
    });

    it('should put unassigned routes on the top', () => {
      component.dataSource.data = [
        {
          id: 1233,
          route: '123',
          customerName: 'abc',
          province: 'test',
          stopType: STOP_TYPES[0].id,
          IDOsuggestion: '213',
          status: 'Active',
          packageType: 'PKG',
          shipperPrn: 'A32132132',
          streetAddress: '123 Random Street',
          addressCorrected: false,
          city: 'Scranton',
          postal: '12345',
          readyTime: '00:00',
          commitTime: '00:00',
          completeTime: '00:00',
          isRouteAssigned: false,
          countryCode: 'CA',
        },
        {
          id: 123,
          route: '',
          stopType: STOP_TYPES[1].id,
          customerName: 'abc2',
          province: 'test2',
          IDOsuggestion: '212',
          status: 'Inactive',
          packageType: 'Letter',
          shipperPrn: 'A321332132',
          streetAddress: '456 Random Street',
          addressCorrected: true,
          city: 'New York',
          postal: '22335',
          readyTime: '10:00',
          commitTime: '20:00',
          countryCode: 'CA',
          completeTime: '30:00',
          isRouteAssigned: true,
        },
      ];

      spyOn(component.dataSource, '_updateChangeSubscription');
      component.sortDataSource('desc');
      expect(component.dataSource._updateChangeSubscription).toHaveBeenCalled();
    });
  });
});
