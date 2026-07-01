import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import { FormBuilder, FormControl } from '@angular/forms';
import type { TableColumn } from '@common-models/table-column.model';
import { WarehouseOutboundService } from '@services/inbound/warehouse-outbound/warehouse-outbound.service';
import { mockWarehouseOutbound } from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { WarehouseOutboundTableComponent } from './warehouse-outbound-table.component';
import { ColumnIds, MOCK_TABLE_CONSTS } from './warehouse-outbound.constant';

describe('WarehouseOutboundTableComponent', () => {
  let component: WarehouseOutboundTableComponent;
  let fixture: ComponentFixture<WarehouseOutboundTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let warehouseOutboundService: MockedObject<WarehouseOutboundService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [WarehouseOutboundTableComponent],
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
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    warehouseOutboundService = TestBed.inject(
      WarehouseOutboundService,
    ) as MockedObject<WarehouseOutboundService>;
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
      vi.spyOn(component, 'search');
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
      expect(result).toBe(true);
    });
    it("should check createFilter value for 'sortDate' field", () => {
      const filterQuery = JSON.stringify({ sortDate: 'May 2, 2023' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
    it("should check createFilter value for 'sortCode' field", () => {
      const filterQuery = JSON.stringify({ sortCode: 'L1' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
  });

  describe('addNew', () => {
    it('should add new warehouse outbound', () => {
      warehouseOutboundService.outboundScan.mockReturnValue(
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
