import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { AddNewLocalInterceptModalComponent } from 'src/app/components/position-operations/intercept-summary/add-new-local-intercept-modal/add-new-local-intercept-modal.component';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { InputChangeEventDetail } from '@ionic/angular';
import {
  AddInterceptSummaryResponse,
  CancelInterceptSummaryResponse,
  InterceptSummary,
  InterceptSummaryResponse,
} from 'src/app/core/models/position-operations/intercepts.model';
import { InterceptsService } from 'src/app/core/services/position-operations/intercepts-service/intercepts-service';
import { BUTTON_CLICK } from '../../shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '../../shared/modal/warning-modal/warning-modal.component';
import { InterceptSummaryComponent } from './intercept-summary.component';
import { ColumnIds, MOCK_TABLE_CONSTS } from './intercept-summary.constant';

describe('InterceptSummaryTableComponent', () => {
  let component: InterceptSummaryComponent;
  let fixture: ComponentFixture<InterceptSummaryComponent>;
  let interceptsServiceSpy: jasmine.SpyObj<InterceptsService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InterceptSummaryComponent],
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      providers: [
        {
          provide: InterceptsService,
          useValue: jasmine.createSpyObj(InterceptsService, [
            'addLocalIntercept',
            'getIntercepts',
            'cancelLocalIntercept',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'openWarningModal',
            'lockUpdateLoadingModal',
            'exportExcel',
            'searchFilter',
            'clearAllFilters',
            'updateLoadingModal',
            'updateBannerType',
          ]),
        },
        provideHttpClientTesting(),
        provideHttpClient(withInterceptorsFromDi()),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InterceptSummaryComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_TABLE_CONSTS;
    component.originalData.data = MOCK_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<typeof component>);

    const interceptSummaryResponse: InterceptSummaryResponse = {
      code: 200,
      deviceStatus: 'active',
      status: 'success',
      response: {
        intercepts: MOCK_TABLE_CONSTS,
      },
    };

    const addInterceptSummaryResponse: AddInterceptSummaryResponse = {
      code: 200,
      deviceStatus: 'active',
      status: 'success',
      response: {
        data: MOCK_TABLE_CONSTS[0],
      },
    };

    const cancelInterceptSummaryResponse: CancelInterceptSummaryResponse = {
      code: 200,
      deviceStatus: 'active',
      status: 'success',
      response: {
        data: 'Successfuly cancelled',
      },
    };

    interceptsServiceSpy = TestBed.inject(
      InterceptsService,
    ) as jasmine.SpyObj<InterceptsService>;

    interceptsServiceSpy.getIntercepts.and.returnValue(
      of(interceptSummaryResponse),
    );
    interceptsServiceSpy.addLocalIntercept.and.returnValue(
      of(addInterceptSummaryResponse),
    );
    interceptsServiceSpy.cancelLocalIntercept.and.returnValue(
      of(cancelInterceptSummaryResponse),
    );
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('exportExcel', () => {
    it('should export excel file', () => {
      component.exportExcel();
      expect(commonUtilSpy.exportExcel).toHaveBeenCalled();
    });
  });

  describe('search', () => {
    it('should search for given string', () => {
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filters', () => {
      component.clearAllFilters();
      expect(commonUtilSpy.clearAllFilters).toHaveBeenCalledWith(
        component.dataSource,
        MOCK_TABLE_CONSTS,
        [
          component.trackingNumberData.formControl,
          component.timeData.formControl,
          component.dateData.formControl,
        ],
        [
          component.statusData,
          component.interceptTypeData,
          component.reasonData,
        ],
      );
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change and set STATUS formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.STATUS,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set INTERCEPT_TYPE formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.INTERCEPT_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set REASON formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.REASON,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set TIME formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.TIME,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      const event = {
        target: {
          value: '',
        },
      } as unknown as string | string[] | CustomEvent<InputChangeEventDetail>;
      component.onStatusChangeForDropdowns(event, field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should search value when columnId is TRACKING_NUMBER', () => {
      const field: TableColumn = {
        itemId: ColumnIds.TRACKING_NUMBER,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('createFilter', () => {
    it("should check createFilter value for 'date' field", () => {
      const filterQuery = JSON.stringify({ date: 'May 6, 2023' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it("should check createFilter value for 'time' field", () => {
      const filterQuery = JSON.stringify({ time: '09:15' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it("should check createFilter value for 'trackingNumber' field", () => {
      const filterQuery = JSON.stringify({ trackingNumber: 'B7040S92WQ0' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeFalse();
    });
    it("should check createFilter value for 'status' field", () => {
      const filterQuery = JSON.stringify({ status: 'Intercepted' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
  });
  describe('newLocalIntercept', () => {
    it('should open New Local intercept modal with correct options', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            trackingNumber: 'B7040S92WQ0234',
          }),
      } as MatDialogRef<typeof component>);

      component.newLocalIntercept();
      expect(dialogSpy.open).toHaveBeenCalledWith(
        AddNewLocalInterceptModalComponent,
        {
          minWidth: '24.13rem',
          disableClose: true,
          autoFocus: false,
        },
      );
    });
  });
  describe('subscribeToInterceptService', () => {
    it('should call subscribeToInterceptService on init', () => {
      spyOn(component, 'subscribeToInterceptService');
      component.ngOnInit();
      expect(component.subscribeToInterceptService).toHaveBeenCalled();
    });
  });

  describe('addNewRecord', () => {
    it('should call addLocalIntercept from InterceptsService', () => {
      const trackingNumber = '12345';
      component.addNewRecord(trackingNumber);
      expect(interceptsServiceSpy.addLocalIntercept).toHaveBeenCalledWith({
        trackingNumber,
      });
    });

    it('should call addLocalIntercept from InterceptsService and get an error if invalid tracking number is used', () => {
      const response: AddInterceptSummaryResponse = {
        code: 400,
        status: 'Failed',
        deviceStatus: '',
        message:
          'Failed to add the local Intercept for given invalid tracking Number',
        response: {
          data: {
            trackingNumber: '',
            status: '',
            interceptType: '',
            time: '',
            date: '',
            reason: '',
          },
        },
      };
      interceptsServiceSpy.addLocalIntercept.and.returnValue(of(response));

      const trackingNumber = '12345';
      component.addNewRecord(trackingNumber);
      expect(interceptsServiceSpy.addLocalIntercept).toHaveBeenCalledWith({
        trackingNumber,
      });
    });
  });

  describe('openCancelInterceptModal', () => {
    it('should open a cancel modal for intercept', () => {
      commonUtilSpy.openWarningModal.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
      } as MatDialogRef<WarningModalComponent, any>);
      const intercept: InterceptSummary = {
        trackingNumber: '1234',
      } as InterceptSummary;
      component.openCancelInterceptModal(intercept);
      expect(interceptsServiceSpy.cancelLocalIntercept).toHaveBeenCalled();
    });
  });
});
