import {
  EventEmitter,
  NO_ERRORS_SCHEMA,
  SimpleChange,
  SimpleChanges,
} from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatSort } from '@angular/material/sort';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { RouteSummary } from 'src/app/core/models/operations';
import { SummaryService } from 'src/app/core/services/operations/summary/summary.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { MOCK_ROUTE_SUMMARY_RESPONSE } from '../route-summary.constants';
import { SummaryComponent } from './summary.component';
import { ColumnIds } from './summary.constants';

describe('SummaryComponent', () => {
  let component: SummaryComponent;
  let fixture: ComponentFixture<SummaryComponent>;
  let mockRouteData: TableColumn;
  let spyCommonUtils: jasmine.SpyObj<CommonUtils>;
  let summaryServiceSpy: jasmine.SpyObj<SummaryService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SummaryComponent],
      imports: [MatSort],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'filterOptions',
            'resetCheckBoxes',
            'resetTextFields',
            'createFilter',
            'clearAllFilters',
            'preventSpecialCharacters',
            'createTableColumn',
            'searchFilter',
            'exportExcel',
          ]),
        },
        {
          provide: SummaryService,
          useValue: jasmine.createSpyObj(SummaryService, [
            'addRoute',
            'getRouteSummary',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(SummaryComponent);
    component = fixture.componentInstance;
    spyCommonUtils = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    component.exportExcelEvent = new EventEmitter<boolean>(true);
    component.addRouteEvent = new EventEmitter<RouteSummary>();

    mockRouteData = {
      itemId: ColumnIds.ROUTE,
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.routeData = mockRouteData;
    component.summaryData$ = of(MOCK_ROUTE_SUMMARY_RESPONSE);
    spyCommonUtils.preventSpecialCharacters.and.returnValue(true);

    summaryServiceSpy = TestBed.inject(
      SummaryService,
    ) as jasmine.SpyObj<SummaryService>;
    summaryServiceSpy.getRouteSummary.and.returnValue(
      of(MOCK_ROUTE_SUMMARY_RESPONSE),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should export excel when receives event', () => {
      spyOn(component, 'exportExcel');
      component.exportExcelEvent.subscribe((t) => {
        expect(t).toBe(true);
        expect(component.exportExcel).toHaveBeenCalled();
      });
    });

    xit('should set datasource and sorting', () => {
      component.ngOnInit();
      expect(component.tableData).toEqual(
        MOCK_ROUTE_SUMMARY_RESPONSE.response.routesummary,
      );
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filters', () => {
      component.clearAllFilters();
      expect(spyCommonUtils.clearAllFilters).toHaveBeenCalled();
    });
  });

  describe('ngOnChanges', () => {
    it('should reflect changes when date changes', () => {
      const simpleChanges: SimpleChanges = {
        summaryData$: {
          currentValue: of(MOCK_ROUTE_SUMMARY_RESPONSE),
          previousValue: of(MOCK_ROUTE_SUMMARY_RESPONSE),
          firstChange: true,
        } as SimpleChange,
      };
      component.ngOnChanges(simpleChanges);
      expect(component.dataSource.data).toBe(
        MOCK_ROUTE_SUMMARY_RESPONSE.response.routesummary,
      );
    });
  });

  describe('search', () => {
    it('should search for item and display dropdown', () => {
      component.search();
      expect(spyCommonUtils.searchFilter).toHaveBeenCalled();
    });
  });

  describe('exportExcel', () => {
    it('should open excel sheet', () => {
      component.exportExcelEvent.emit(true);
      component.exportExcel();
    });

    it('should export excel when when table is empty', () => {
      component.dataSource.data = [];
      component.exportExcelEvent.emit(true);

      const result = component.exportExcel();
      expect(result).toBeUndefined();
    });
  });

  xdescribe('addRouteEvent', () => {
    it('should add route when event triggers', () => {
      expect(component.dataSource.data.length).toBe(6);

      const event = { route: '212', id: '1' } as RouteSummary;
      component.addRouteEvent.emit(event);

      expect(component.dataSource.data.length).toBe(7);
    });
  });

  describe('getRouteDetailsLink', () => {
    it('should get route details', () => {
      const event = { route: '212', id: '1' } as RouteSummary;
      const result = component.getRouteDetailsLink(event);
      expect(result).toBe('route-details/212');
    });
  });

  describe('customSorting', () => {
    it('should sort table data', () => {
      component.dataSource.data =
        MOCK_ROUTE_SUMMARY_RESPONSE.response.routesummary;
      component.customSorting(ColumnIds.COMPLETED_DELIVERY_STOPS, false);
      expect(component.dataSource.data.length).toBe(6);
    });

    it('should sort in ascending order when sortDirection is false', () => {
      component.dataSource.data =
        MOCK_ROUTE_SUMMARY_RESPONSE.response.routesummary;
      component.customSorting(ColumnIds.TOTAL_DELIVERY_STOPS, false);

      const firstValue = component.dataSource.data[0].deliveryStops?.total || 0;
      const secondValue =
        component.dataSource.data[1].deliveryStops?.total || 0;
      expect(firstValue).toBeLessThanOrEqual(secondValue);
    });

    it('should sort in descending order when sortDirection is true', () => {
      component.dataSource.data =
        MOCK_ROUTE_SUMMARY_RESPONSE.response.routesummary;
      component.customSorting(ColumnIds.TOTAL_DELIVERY_STOPS, true);

      const firstValue = component.dataSource.data[0].deliveryStops?.total || 0;
      const secondValue =
        component.dataSource.data[1].deliveryStops?.total || 0;
      expect(firstValue).toBeGreaterThanOrEqual(secondValue);
    });
  });

  describe('refreshRows', () => {
    it('should add new route to datasource', () => {
      const initialLength = component.dataSource.data.length;
      const newRoute = { route: '999' } as RouteSummary;

      component.refreshRows(newRoute);

      expect(component.dataSource.data.length).toBe(initialLength + 1);
      expect(component.dataSource.data).toContain(newRoute);
    });
  });
});
