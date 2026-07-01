import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormBuilder, FormControl } from '@angular/forms';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { WarehouseOutboundService } from 'src/app/core/services/inbound/warehouse-outbound/warehouse-outbound.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { mockWarehouseOutbound } from '../../mock-api-return-values.constants';
import { WarehouseOutboundTableComponent } from './warehouse-outbound-table.component';
import {
  ColumnIds,
  MOCK_TABLE_CONSTS,
} from './warehouse-outbound-table.constant';

describe('WarehouseOutboundTableComponent', () => {
  let component: WarehouseOutboundTableComponent;
  let fixture: ComponentFixture<WarehouseOutboundTableComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let warehouseOutboundService: jasmine.SpyObj<WarehouseOutboundService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WarehouseOutboundTableComponent],
      providers: [
        FormBuilder,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'searchFilter',
            'clearAllFilters',
            'updateBannerType',
          ]),
        },
        {
          provide: WarehouseOutboundService,
          useValue: jasmine.createSpyObj(WarehouseOutboundService, [
            'outboundScan',
          ]),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseOutboundTableComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(WarehouseOutboundTableComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    warehouseOutboundService = TestBed.inject(
      WarehouseOutboundService,
    ) as jasmine.SpyObj<WarehouseOutboundService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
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
        component.warehouseScan,
        [
          component.trackingNumberData.formControl,
          component.sortDate.formControl,
          component.sortCode.formControl,
        ],
      );
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change and set SORT_CODE formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.SORT_CODE,
        ids: [],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('createFilter', () => {
    it("should check createFilter value for 'item' field", () => {
      const filterQuery = JSON.stringify({ item: '1Z1144YY2435841703' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it("should check createFilter value for 'sortDate' field", () => {
      const filterQuery = JSON.stringify({ sortDate: 'May 2, 2023' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it("should check createFilter value for 'sortCode' field", () => {
      const filterQuery = JSON.stringify({ sortCode: 'L1' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
  });

  describe('addNew', () => {
    it('should add new warehouse outbound', () => {
      warehouseOutboundService.outboundScan.and.returnValue(
        of({
          status: 'ok',
          code: 200,
          response: {
            whseScans: mockWarehouseOutbound,
            message: 'test',
            accepted: 1,
            rejected: 0,
          },
        }),
      );
      const newRecord = [
        {
          trackingNumber: '1Z9372547252222222',
          sortDate: 'March 25, 2024',
          sortCode: 'D1',
          flex: '',
          reason: '',
          status: '',
        },
      ];
      component.addNew(newRecord, false);

      expect(component.dataSource.data).toContain(mockWarehouseOutbound[0]);
    });
  });
});
