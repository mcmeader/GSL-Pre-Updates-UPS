import { DatePipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { RouteSummary } from 'src/app/core/models/operations';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { ServiceSupportUtils } from 'src/app/core/utils/service-support/service-support.utils';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { RouteSummaryComponent } from './route-summary.component';
import { MOCK_ROUTE_SUMMARY_RESPONSE } from './route-summary.constants';

describe('RouteSummaryComponent', () => {
  let component: RouteSummaryComponent;
  let fixture: ComponentFixture<RouteSummaryComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let datePipeSpy: jasmine.SpyObj<DatePipe>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;
  let serviceSupportUtilsSpy: jasmine.SpyObj<ServiceSupportUtils>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let routerSpy: jasmine.SpyObj<Router>;
  let activatedRouteSpy: jasmine.SpyObj<ActivatedRoute>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RouteSummaryComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: DatePipe,
          useValue: jasmine.createSpyObj(DatePipe, ['transform']),
        },
        {
          provide: HttpClient,
          useValue: jasmine.createSpyObj(HttpClient, ['get']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, ['getRouteSummary']),
        },
        {
          provide: ServiceSupportUtils,
          useValue: jasmine.createSpyObj(ServiceSupportUtils, [
            'getMonthFirstFormattedDate',
          ]),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getCurrentLocation$',
          ]),
        },
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, ['navigate']),
        },
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParams: {},
            },
          },
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RouteSummaryComponent);
    component = fixture.componentInstance;
    component.summaryData$ = of(MOCK_ROUTE_SUMMARY_RESPONSE);

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    datePipeSpy = TestBed.inject(DatePipe) as jasmine.SpyObj<DatePipe>;
    datePipeSpy.transform.and.returnValue('12/12/2012');
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    matDialogSpy.open.and.returnValue({
      afterClosed: () =>
        of({
          saved: true,
          data: [
            {
              route: '2',
            } as RouteSummary,
          ],
        }),
    } as MatDialogRef<typeof component>);

    serviceSupportUtilsSpy = TestBed.inject(
      ServiceSupportUtils,
    ) as jasmine.SpyObj<ServiceSupportUtils>;
    serviceSupportUtilsSpy.getMonthFirstFormattedDate.and.returnValue(
      '01/01/2024',
    );
    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;

    summaryServiceSpy.getRouteSummary.and.returnValue(
      of(MOCK_ROUTE_SUMMARY_RESPONSE),
    );

    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({ location: { fileUploadEnabled: true } } as any),
    );

    routerSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    activatedRouteSpy = TestBed.inject(
      ActivatedRoute,
    ) as jasmine.SpyObj<ActivatedRoute>;

    component.date = new Date();
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('sendExportExcelSignal', () => {
    it('should emit an event when export excel button is clicked', () => {
      spyOn(component.exportExcelEvent, 'emit');
      component.sendExportExcelSignal();
      expect(component.exportExcelEvent.emit).toHaveBeenCalled();
    });
  });

  describe('sendAddRouteSignal', () => {
    it('should emit an event when add route button is clicked', () => {
      spyOn(component.addRouteEvent, 'emit');
      component.sendAddRouteSignal({
        route: '2',
      } as RouteSummary);
      expect(component.addRouteEvent.emit).toHaveBeenCalled();
    });
  });

  describe('dateChanged', () => {
    it('should change date', () => {
      component.dateChanged(new Date());
    });

    it('should update query params and fetch new data when date changes', () => {
      const newDate = new Date('2024-02-01');
      serviceSupportUtilsSpy.getMonthFirstFormattedDate.and.returnValue(
        '02/01/2024',
      );

      component.dateChanged(newDate);

      expect(routerSpy.navigate).toHaveBeenCalledWith([], {
        relativeTo: activatedRouteSpy,
        queryParams: { date: '02/01/2024' },
        queryParamsHandling: 'merge',
      });
      expect(summaryServiceSpy.getRouteSummary).toHaveBeenCalledWith(
        MOCK_USER.location,
        '02/01/2024',
      );
    });
  });

  describe('fileUpload', () => {
    it('should upload file when attempted', () => {
      component.fileUpload();
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
  });

  describe('ngOnInit', () => {
    it('should initialize with query date when available', () => {
      activatedRouteSpy.snapshot.queryParams = { date: '01/15/2024' };
      component.ngOnInit();

      expect(component.selectedDate).toBe('01/15/2024');
    });

    it('should initialize with current date when no query date', () => {
      activatedRouteSpy.snapshot.queryParams = {};
      component.ngOnInit();

      expect(
        serviceSupportUtilsSpy.getMonthFirstFormattedDate,
      ).toHaveBeenCalled();
    });

    it('should load route summary data on init', () => {
      component.ngOnInit();

      expect(userServiceSpy.getCurrentUser$).toHaveBeenCalled();
      expect(summaryServiceSpy.getRouteSummary).toHaveBeenCalled();
    });

    it('should populate routes array from response', () => {
      component.routes = [];
      component.ngOnInit();

      expect(component.routes.length).toBeGreaterThan(0);
    });
  });

  describe('resetState', () => {
    it('should reset date to current date', () => {
      const oldDate = new Date('2020-01-01');
      component.date = oldDate;

      component.resetState();

      expect(component.date).not.toEqual(oldDate);
      expect(component.date).toEqual(jasmine.any(Date));
    });
  });

  describe('isFileUploadAllowed', () => {
    it('should set fileUploadAllowed to true when enabled', () => {
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({ location: { fileUploadEnabled: true } } as any),
      );

      component.isFileUploadAllowed();

      expect(component.fileUploadAllowed).toBe(true);
    });

    it('should set fileUploadAllowed to false when disabled', () => {
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({ location: { fileUploadEnabled: false } } as any),
      );

      component.isFileUploadAllowed();

      expect(component.fileUploadAllowed).toBe(false);
    });

    it('should default to true when fileUploadEnabled is undefined', () => {
      locationServiceSpy.getCurrentLocation$.and.returnValue(
        of({ location: {} } as any),
      );

      component.isFileUploadAllowed();

      expect(component.fileUploadAllowed).toBe(true);
    });
  });
});
