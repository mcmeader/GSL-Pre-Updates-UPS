import { DatePipe } from '@angular/common';
import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ChangeDetectorRef, NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ActivatedRoute, Router } from '@angular/router';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import {
  OperationsRouteDetail,
  TableOperationsRouteDetails,
} from 'src/app/core/models/operations/operations-route-details.model';
import { DataService } from 'src/app/core/services/data/data.service';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { OperationsUtils } from 'src/app/core/utils/operations/operations.utils';
import { AddOperationsStopComponent } from '../add-operations-stop/add-operations-stop.component';
import {
  CREATE_PICKUP_RESPONSE,
  MOCK_CREATE_PICKUP_REQUEST,
} from '../add-operations-stop/add-operations-stop.constants';
import { EditOperationsStopComponent } from '../edit-operations-stop/edit-operations-stop.component';
import { MOCK_DETAILS_DATA } from '../route-details.constants';
import { PendingStopsComponent } from './pending-stops.component';

describe('PendingStopsComponent', () => {
  let component: PendingStopsComponent;
  let fixture: ComponentFixture<PendingStopsComponent>;
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, [
    'open',
    'closeAll',
  ]);
  let spyDialog: jasmine.SpyObj<MatDialog>;
  let mockData: TableOperationsRouteDetails[];
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;
  let operationsUtilsSpy: jasmine.SpyObj<OperationsUtils>;
  let spyActivatedRoute: jasmine.SpyObj<ActivatedRoute>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let spyCommonUtils: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PendingStopsComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'exportExcel',
            'updateBannerType',
          ]),
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, ['getRouteDetails']),
        },
        DatePipe,
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, [
            'getCurrentNavigation',
            'currentNavigation',
          ]),
        },
        {
          provide: ActivatedRoute,
          useValue: jasmine.createSpyObj(ActivatedRoute, ['params']),
        },
        {
          provide: OperationsUtils,
          useValue: jasmine.createSpyObj(OperationsUtils, [
            'editStop',
            'getSelectedRoute',
          ]),
        },
        DataService,
        ChangeDetectorRef,

        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        //REMOVE THESE THE DATA SERVICE IS THE PROBLEM
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PendingStopsComponent);
    component = fixture.componentInstance;
    spyActivatedRoute = TestBed.inject(
      ActivatedRoute,
    ) as jasmine.SpyObj<ActivatedRoute>;
    spyActivatedRoute.params = of({ id: 123 });
    spyCommonUtils = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;
    summaryServiceSpy.getRouteDetails.and.returnValue(of(MOCK_DETAILS_DATA));

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    spyDialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    component.dataSource.data = [
      mockData as unknown as TableOperationsRouteDetails,
    ];
    component.planDate = new Date();
    component.routerData = { selectedDate: new Date().toString() };
    mockData = [
      {
        index: 0,
        displayStop: true,
        type: 'PS',
        id: 1,
        density: 'C',
        cosignee: 'Johnson Pharmaceutical',
        address: '45 Fearsbear road',
        city: 'Scranton',
        postal: '02121',
        trackingNumber: '1Z134243124124',
        commitTime: '12:00',
        eta: '12:00',
        completionTime: '',
        scanCode: 'Sig Obtained',
        description: 'test',
        amtDue: '234.32',
        amtCollected: '12.420',
        shipperNumber: 'f321sf',
        stopDate: new Date(),
        province: 'QA',
      },
      {
        index: 1,
        displayStop: true,
        id: 11,
        type: 'PS',
        density: 'R', //Residential
        cosignee: '',
        address: '',
        city: '',
        postal: '',
        completionTime: '',
        stopDate: new Date(),
        trackingNumber: '1Z134246124124',
        commitTime: '12:00', //24 hour time
        eta: '12:00', //24 hour time
        scanCode: 'Sig Obtained',
        description: 'test',
        amtDue: '234.32',
        amtCollected: '12.42',
        shipperNumber: 'f321sf',
        province: 'QA',
      },
      {
        index: 2,
        displayStop: true,
        id: 12,
        type: 'PS',
        density: 'R', //Residential
        cosignee: '',
        address: '',
        city: '',
        postal: '',
        completionTime: '',
        stopDate: new Date(),
        trackingNumber: '1Z134246124124',
        commitTime: '12:00', //24 hour time
        eta: '12:00', //24 hour time
        scanCode: 'Sig Obtained',
        description: 'test',
        amtDue: '234.32',
        amtCollected: '12.42',
        shipperNumber: 'f321sf',
        province: 'QA',
      },
    ];

    operationsUtilsSpy = TestBed.inject(
      OperationsUtils,
    ) as jasmine.SpyObj<OperationsUtils>;
    operationsUtilsSpy.editStop.and.returnValue(mockData);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('search', () => {
    it('should search through the list', () => {
      component.search('test');
      expect(component.dataSource.filter).toBe('test');
    });
  });

  describe('exportExcel', () => {
    it('should download excel files', () => {
      component.exportExcel();
      expect(spyCommonUtils.exportExcel).toHaveBeenCalled();
    });
  });

  describe('addStop', () => {
    xit('should open a dialog for adding a stop', () => {
      spyDialog.open.and.returnValue({
        afterClosed: () => of(true),
      } as MatDialogRef<AddOperationsStopComponent>);
      expect(spyDialog.open).toHaveBeenCalled();
    });
  });

  describe('getRowSpan', () => {
    it('should update row spans as per the index', () => {
      const mockRouteDetails = {
        index: 0,
        id: 123,
        displayStop: true,
      } as TableOperationsRouteDetails;
      const result = component.getRowSpan(mockRouteDetails);

      expect(result).toBe(0);
    });
  });

  describe('editStop', () => {
    xit('should edit stop when clicked on pencil icon', () => {
      const value = {
        value: {
          request: MOCK_CREATE_PICKUP_REQUEST,
          response: CREATE_PICKUP_RESPONSE,
        },
      };
      spyDialog.open.and.returnValue({
        afterClosed: () => of(value),
      } as MatDialogRef<EditOperationsStopComponent>);

      const mockRouteDetails = {
        id: 1,
        type: 'PS',
        state: 'Pending',
      } as OperationsRouteDetail;
      component.editStop(mockRouteDetails, 0);

      expect(spyDialog.open).toHaveBeenCalled();
    });
  });
});
