import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl } from '@angular/forms';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { WarehouseScanService } from 'src/app/core/services/inbound/warehouse-scan/warehouse-scan.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { WarehouseScanTableComponent } from './warehouse-scan-table.component';
import { ColumnIds, MOCK_TABLE_CONSTS } from './warehouse-scan-table.constant';

describe('WarehouseScanTableComponent', () => {
  let component: WarehouseScanTableComponent;
  let fixture: ComponentFixture<WarehouseScanTableComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let warehouseScanService: jasmine.SpyObj<WarehouseScanService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WarehouseScanTableComponent],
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
          provide: WarehouseScanService,
          useValue: jasmine.createSpyObj(WarehouseScanService, [
            'addWarehouseScan',
          ]),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WarehouseScanTableComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    warehouseScanService = TestBed.inject(
      WarehouseScanService,
    ) as jasmine.SpyObj<WarehouseScanService>;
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
        MOCK_TABLE_CONSTS,
        [
          component.trackingNumberData.formControl,
          component.sortDate.formControl,
          component.sortCode.formControl,
          component.location.formControl,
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
    it("should check createFilter value for 'trackingNumber' field", () => {
      const filterQuery = JSON.stringify({ trackingNumber: '1Z937254729' });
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
    it('should add new warehouse scan', () => {
      const newRecord = [
        {
          trackingNumber: '1Z943637754',
          sortDate: 'May 12, 2023',
          sortCode: 'S7',
          location: 'EW',
          flex: 'Security screening required',
          reason: 'Lorem Ipsum',
          status: 'Active',
        },
      ];
      warehouseScanService.addWarehouseScan.and.returnValue(
        of({
          status: 'ok',
          code: 200,
          response: { whseScans: newRecord },
        }),
      );

      component.addNew(newRecord, true);
      const newEntry =
        component.dataSource.data[component.dataSource.data.length - 1];
      expect(newEntry).toEqual(newRecord[0]);
    });
  });
});
