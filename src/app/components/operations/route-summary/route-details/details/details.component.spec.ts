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
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';

import { DENSITY, DENSITY_ABB } from 'src/app/core/enums/operations.enum';
import {
  OperationsRouteDetail,
  TableOperationsRouteDetails,
} from 'src/app/core/models/operations/operations-route-details.model';
import { DataService } from 'src/app/core/services/data/data.service';
import { DeliveryService } from 'src/app/core/services/operations/delivery/delivery.service';
import { PickupService } from 'src/app/core/services/operations/pickup/pickup.service';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { OperationsUtils } from 'src/app/core/utils/operations/operations.utils';
import { AddOperationsStopComponent } from '../add-operations-stop/add-operations-stop.component';
import {
  MOCK_CREATE_DELIVERY_REQUEST,
  MOCK_CREATE_PICKUP_REQUEST,
} from '../add-operations-stop/add-operations-stop.constants';
import { EditOperationsStopComponent } from '../edit-operations-stop/edit-operations-stop.component';
import {
  deliveryServiceResponse,
  MOCK_DETAILS_DATA,
  pickupServiceResponse,
} from '../route-details.constants';
import { DetailsComponent } from './details.component';
import { TableHeaderComponent } from 'src/app/components/shared/table/components/table-header/table-header.component';

describe('DetailsComponent', () => {
  let component: DetailsComponent;
  let fixture: ComponentFixture<DetailsComponent>;
  let spyDialog: jasmine.SpyObj<MatDialog>;
  let spyCommonUtils: jasmine.SpyObj<CommonUtils>;
  let operationUtilsSpy: jasmine.SpyObj<OperationsUtils>;
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;
  let spyActivatedRoute: jasmine.SpyObj<ActivatedRoute>;
  let deliveryServiceSpy: jasmine.SpyObj<DeliveryService>;
  let pickupServiceSpy: jasmine.SpyObj<PickupService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DetailsComponent, TableHeaderComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, [
            'getCurrentNavigation',
            'currentNavigation',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'filterOptions',
            'clearAllFilters',
            'exportExcel',
            'createFilter',
            'filterColumnOnOptionChange',
            'updateLoadingModal',
            'updateBannerType',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, ['getRouteDetails']),
        },
        DatePipe,
        {
          provide: ActivatedRoute,
          useValue: jasmine.createSpyObj(ActivatedRoute, ['params']),
        },
        {
          provide: DeliveryService,
          useValue: jasmine.createSpyObj(DeliveryService, ['createDelivery']),
        },
        {
          provide: PickupService,
          useValue: jasmine.createSpyObj(PickupService, ['createPickup']),
        },
        {
          provide: OperationsUtils,
          useValue: jasmine.createSpyObj(OperationsUtils, [
            'getSelectedRoute',
            'createDetailsTable',
          ]),
        },

        DataService,
        ChangeDetectorRef,
        //REMOVE THESE THE DATA SERVICE IS THE PROBLEM
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DetailsComponent);
    component = fixture.componentInstance;
    spyActivatedRoute = TestBed.inject(
      ActivatedRoute,
    ) as jasmine.SpyObj<ActivatedRoute>;
    spyActivatedRoute.params = of({ id: '001' });

    spyCommonUtils = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    operationUtilsSpy = TestBed.inject(
      OperationsUtils,
    ) as jasmine.SpyObj<OperationsUtils>;
    operationUtilsSpy.getSelectedRoute.and.returnValue([
      { id: 123 } as TableOperationsRouteDetails,
    ]);
    operationUtilsSpy.createDetailsTable.and.returnValue([
      { id: 123 } as TableOperationsRouteDetails,
    ]);

    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;
    summaryServiceSpy.getRouteDetails.and.returnValue(of(MOCK_DETAILS_DATA));

    deliveryServiceSpy = TestBed.inject(
      DeliveryService,
    ) as jasmine.SpyObj<DeliveryService>;
    deliveryServiceSpy.createDelivery.and.returnValue(
      of(deliveryServiceResponse),
    );

    pickupServiceSpy = TestBed.inject(
      PickupService,
    ) as jasmine.SpyObj<PickupService>;
    pickupServiceSpy.createPickup.and.returnValue(of(pickupServiceResponse));

    spyDialog = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    component.dataSource.data = MOCK_DETAILS_DATA.response
      .scan as unknown as TableOperationsRouteDetails[];
    component.planDate = new Date('01/01/2014');
    component.routerData = { selectedDate: new Date('01/01/2014').toString() };
    component.locationCode = 'NJPAR1';

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('exportExcel', () => {
    it('should download excel files', () => {
      component.exportExcel();
      expect(spyCommonUtils.exportExcel).toHaveBeenCalled();
    });
  });

  describe('search', () => {
    it('should search through the list', () => {
      component.search('test');
      expect(component.dataSource.filter).toBe('test');
    });
  });

  xdescribe('addStop', () => {
    it('should open a dialog for adding a stop', () => {
      spyDialog.open.and.returnValue({
        afterClosed: () => of(MOCK_CREATE_DELIVERY_REQUEST),
      } as MatDialogRef<AddOperationsStopComponent>);
      fixture.detectChanges();
      expect(spyDialog.open).toHaveBeenCalledWith(AddOperationsStopComponent, {
        disableClose: true,
        autoFocus: false,
        minWidth: '25rem',
        minHeight: '37.5rem',
        data: { route: '001', planDate: new Date('01/01/2014') },
      });
      expect(deliveryServiceSpy.createDelivery).toHaveBeenCalled();
      expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_SUCCESS,
      );
    });

    it('should open a dialog for adding a stop and create Pickup stop', () => {
      spyDialog.open.and.returnValue({
        afterClosed: () => of(MOCK_CREATE_PICKUP_REQUEST),
      } as MatDialogRef<AddOperationsStopComponent>);
      fixture.detectChanges();
      expect(spyDialog.open).toHaveBeenCalledWith(AddOperationsStopComponent, {
        disableClose: true,
        autoFocus: false,
        minWidth: '25rem',
        minHeight: '37.5rem',
        data: { route: '001', planDate: new Date('01/01/2014') },
      });
      expect(pickupServiceSpy.createPickup).toHaveBeenCalled();
      expect(spyCommonUtils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.API_SUCCESS,
      );
    });
  });

  describe('editStop', () => {
    it('should open a dialog for editing a stop', () => {
      const mockRouteDetails = { id: 1 } as OperationsRouteDetail;
      const value = {
        request: MOCK_CREATE_PICKUP_REQUEST,
        response: MOCK_DETAILS_DATA,
      };

      const spy = spyOn(component.header, 'clearSearchText');

      spyDialog.open.and.returnValue({
        afterClosed: () => of(value),
      } as MatDialogRef<EditOperationsStopComponent>);

      component.editStop(mockRouteDetails);

      expect(spy).toHaveBeenCalledTimes(1);

      expect(spyDialog.open).toHaveBeenCalled();
    });
  });

  describe('getRowSpan', () => {
    it('should update row spans as per the index', () => {
      const mockRouteDetails = {
        index: 0,
        id: 1,
        displayStop: true,
      } as TableOperationsRouteDetails;
      const result = component.getRowSpan(mockRouteDetails);

      expect(result).toBe(0);
    });
  });

  describe('getDensity', () => {
    it('should convert the density for Resendential', () => {
      const abbreviatedDensity = component.getDensity(DENSITY.RESIDENTIAL);
      expect(abbreviatedDensity).toBe(DENSITY_ABB.R);
    });

    it('should convert the density for COMMERCIAL', () => {
      const abbreviatedDensity = component.getDensity(DENSITY.COMMERCIAL);
      expect(abbreviatedDensity).toBe(DENSITY_ABB.C);
    });

    it('should convert the density for UNKNOWN', () => {
      const abbreviatedDensity = component.getDensity(DENSITY.UNKNOWN);
      expect(abbreviatedDensity).toBe(DENSITY_ABB.U);
    });

    it('should convert the density for random as Unknown', () => {
      const abbreviatedDensity = component.getDensity('random');
      expect(abbreviatedDensity).toBe(DENSITY_ABB.U);
    });
  });
});
