import { HttpClient } from '@angular/common/http';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_ROUTE_ADMIN_CONSTS, RouteAdmin } from 'src/app/core/models/admin';
import { OperationsPickup } from 'src/app/core/models/operations/operations-pickup.model';
import { RouteService } from 'src/app/core/services/admin/route/route.service';
import { PickupAssignmentsService } from 'src/app/core/services/operations/pickup-assignments/pickup-assignments.service';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ServiceSupportUtils } from 'src/app/core/utils/service-support/service-support.utils';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { MOCK_ROUTE_SUMMARY_RESPONSE } from '../route-summary/route-summary.constants';
import { PickupAssignmentComponent } from './pickup-assignment.component';
import { MOCK_DATA } from './pickup/pickup.constants';

describe('PickupAssignmentComponent', () => {
  let component: PickupAssignmentComponent;
  let fixture: ComponentFixture<PickupAssignmentComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let pickupSpy: jasmine.SpyObj<PickupAssignmentsService>;
  let serviceSupportUtilsSpy: jasmine.SpyObj<ServiceSupportUtils>;
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let routeServiceSpy: jasmine.SpyObj<RouteService>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  const mockRoute: RouteAdmin = {
    id: 1981858418,
    vehicle: 'TestQAVehicle',
    route_id: 'KKK',
    leavebldg_time: '11:30',
    is_optimizeroute: '1',
    startend_location: 'LEHENGRABEN 22',
    startend_address: 'Facility 2',
    startend_latitude: '',
    startend_longitude: '',
    break_exist: '1',
    break_start: '1',
    break_end: '1',
    break_duration: '5',
    waittime_del: '4',
    waittime_pickup: '4',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PickupAssignmentComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: HttpClient,
          useValue: jasmine.createSpyObj(HttpClient, ['get']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: PickupAssignmentsService,
          useValue: jasmine.createSpyObj(PickupAssignmentsService, [
            'getAllPickups',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['getFormattedDate']),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, ['getRouteSummary']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: RouteService,
          useValue: jasmine.createSpyObj(RouteService, ['getAllRoutes']),
        },
        {
          provide: ServiceSupportUtils,
          useValue: jasmine.createSpyObj(ServiceSupportUtils, [
            'getMonthFirstFormattedDate',
          ]),
        },
        {
          provide: RouteService,
          useValue: jasmine.createSpyObj(RouteService, ['getAllRoutes']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PickupAssignmentComponent);
    component = fixture.componentInstance;

    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () =>
        of({
          route: '123',
        } as OperationsPickup),
    } as MatDialogRef<typeof component>);

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilsSpy.getFormattedDate.and.returnValue(new Date().toString());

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

    serviceSupportUtilsSpy = TestBed.inject(
      ServiceSupportUtils,
    ) as jasmine.SpyObj<ServiceSupportUtils>;
    serviceSupportUtilsSpy.getMonthFirstFormattedDate.and.returnValue(
      '01/01/2024',
    );

    pickupSpy = TestBed.inject(
      PickupAssignmentsService,
    ) as jasmine.SpyObj<PickupAssignmentsService>;

    pickupSpy.getAllPickups.and.returnValue(
      of({ response: { pickupAssignments: MOCK_DATA } }),
    );

    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;

    summaryServiceSpy.getRouteSummary.and.returnValue(
      of(MOCK_ROUTE_SUMMARY_RESPONSE),
    );

    routeServiceSpy = TestBed.inject(
      RouteService,
    ) as jasmine.SpyObj<RouteService>;
    routeServiceSpy.getAllRoutes.and.returnValue(
      of({ response: { routes: [mockRoute] } }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clearFilter', () => {
    it('should clear all filters', () => {
      spyOn(component.resetSelectDropdowns, 'next');
      component.clearFilter();
      expect(component.resetSelectDropdowns.next).toHaveBeenCalled();
    });
  });

  describe('sendAddRouteSignal', () => {
    it('should send an Add route signal to Pickup', () => {
      component.sendAddPickupSignal();
      expect(dialogSpy.open).toHaveBeenCalled();
    });
  });

  describe('exportExcel', () => {
    it('should emit export excel file event', () => {
      component.exportExcel();
      expect(component.exportExcelEvent.value).toBe(true);
    });
  });

  describe('enableClearFilterIcon', () => {
    it('should emit enable clear filter event', () => {
      component.enableClearFilterIcon(true);
      expect(component.filterDisabled).toBe(false);
    });
  });

  describe('getSummaryDashboard', () => {
    it('should get summary dashboard of given date and locationCode', () => {
      component.getSummaryDashboard(new Date(), 'test');
      expect(summaryServiceSpy.getRouteSummary).toHaveBeenCalled();
    });
  });

  describe('dateChanged', () => {
    it('should refresh the rows when date changes', () => {
      component.dateChanged(new Date());
      expect(component.date).toBeTruthy();
    });
  });
});
