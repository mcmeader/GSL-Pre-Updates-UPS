import { FormControl } from '@angular/forms';
import { of } from 'rxjs';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { Items } from 'src/app/core/models/common/items.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { InterceptSummary } from 'src/app/core/models/exceptions/intercepts.model';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { InterceptsComponent } from './intercepts.component';
import {
  ColumnIds,
  DEFAULT_STATUS,
  DEFAULT_TYPE,
  MOCK_INTERCEPT_SUMMARY,
  STATUS,
  TIME_PLACEHOLDERS,
  TYPE,
} from './intercepts.constants';

describe('InterceptsComponent', () => {
  let component: InterceptsComponent;
  let fixture: ComponentFixture<InterceptsComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let exceptionServiceSpy: jasmine.SpyObj<ExceptionsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let closeRowsSpy: jasmine.Spy;
  let filterUpdateSpy: jasmine.Spy;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [InterceptsComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: ExceptionsService,
          useValue: jasmine.createSpyObj(ExceptionsService, [
            'getInterceptSummary',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'filterColumnOnSelect',
            'createTableColumn',
            'createFilter',
            'exportArrayToExcel',
            'clearAllFilters',
            'searchFilter',
            'updateLoadingModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(InterceptsComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_INTERCEPT_SUMMARY;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    closeRowsSpy = spyOn(component, 'closeAllExpandedRows').and.callThrough();
    filterUpdateSpy = spyOn(component, 'handleFilterUpdate').and.callThrough();
    commonUtilSpy.updateLoadingModal.and.returnValue();
    commonUtilSpy.createTableColumn.and.callFake(
      (
        columnId: string,
        ids: Items[] = [],
        formControl = new FormControl(''),
      ) => ({
        itemId: columnId,
        ids: ids,
        formControl: formControl,
      }),
    );
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    exceptionServiceSpy = TestBed.inject(
      ExceptionsService,
    ) as jasmine.SpyObj<ExceptionsService>;
    exceptionServiceSpy.getInterceptSummary.and.returnValue(
      of({
        code: '200',
        status: 'success',
        response: {
          interceptsummary: MOCK_INTERCEPT_SUMMARY,
        },
      }),
    );

    component.trackingNumData = {
      ids: [{ id: 'test', selected: true }],
      formControl: new FormControl(''),
      itemId: ColumnIds.TRACKING,
    };

    component.timeData = {
      ids: [{ id: 'test', selected: true }],
      formControl: new FormControl(''),
      itemId: ColumnIds.TIME,
    };

    component.routeData = {
      ids: [{ id: 'test', selected: true }],
      formControl: new FormControl(''),
      itemId: ColumnIds.ROUTE,
    };

    component.typeData = {
      ids: DEFAULT_TYPE,
      formControl: new FormControl(''),
      itemId: ColumnIds.TYPE_COLUMN,
    };

    component.reasonData = {
      ids: [{ id: 'Reason', selected: true }],
      formControl: new FormControl(''),
      itemId: ColumnIds.REASON,
    };

    component.statusData = {
      ids: DEFAULT_STATUS,
      formControl: new FormControl(''),
      itemId: ColumnIds.STATUS_COLUMN,
    };

    component.fromDateData = {
      placeholder: TIME_PLACEHOLDERS.START_DATE,
      formControl: new FormControl(new Date()),
      minDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate() - 42,
      ),
      maxDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate() + 42,
      ),
    };

    component.toDateData = {
      placeholder: TIME_PLACEHOLDERS.START_DATE,
      formControl: new FormControl(new Date()),
      minDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate() - 42,
      ),
      maxDate: new Date(
        new Date().getFullYear(),
        new Date().getMonth(),
        new Date().getDate() + 42,
      ),
    };

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    xit('should properly set items for type and status dropdowns', () => {
      const rand = Math.ceil(
        Math.random() * (MOCK_INTERCEPT_SUMMARY.length - 1),
      );
      component.ngOnInit();
      expect(component.dataSource.filterPredicate).toBeDefined();
      const testValue: InterceptSummary = component.dataSource.data[rand];
      expect(testValue.primaryColor).toBe(rand % 2 === 0);
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filters, collapse all rows, set form controls to null, and clear dropdowns when clicked', () => {
      // Mark controls as touched so we can verify they're reset
      component.fromDateData.formControl.markAsTouched();
      component.toDateData.formControl.markAsTouched();

      component.clearAllFilters();

      expect(component.trackingNumData.formControl.value).toEqual('');
      expect(component.typeData.formControl.value).toEqual('');
      expect(
        (component.fromDateData.formControl.value as Date).getDate(),
      ).toEqual(
        new Date(
          component.currentDate.getFullYear(),
          component.currentDate.getMonth(),
          component.currentDate.getDate() - 7,
        ).getDate(),
      );
      expect(
        (component.toDateData.formControl.value as Date).getDate(),
      ).toEqual(component.currentDate.getDate());
      expect(component.timeData.formControl.value).toEqual('');
      expect(component.routeData.formControl.value).toEqual('');
      expect(component.resetSelectDropdowns.value).toBeTrue();
      expect(closeRowsSpy).toHaveBeenCalled();
      expect(component.fromDateData.formControl.touched).toBeFalse();
      expect(component.toDateData.formControl.touched).toBeFalse();
    });
  });

  describe('onStatusChange', () => {
    function testSelectOption(
      column: TableColumn,
      searchResults: Items[],
      expectedResult: string[],
    ) {
      column.ids = searchResults;
      // Map Items to string IDs for the form control value
      const selectedIds = searchResults
        .filter((item) => item.selected)
        .map((item) => item.id);

      component.onStatusChange(column.itemId, selectedIds);
      tick();

      const expectedValue = column.formControl.value;
      expect(closeRowsSpy).toHaveBeenCalled();
      expect(expectedValue).toEqual(expectedResult);
      expect(filterUpdateSpy).toHaveBeenCalled();
    }

    it('should set form control value and update filter for STATUSID ', fakeAsync(() => {
      testSelectOption(
        component.statusData,
        [
          { id: STATUS.ACTIVE, selected: true },
          { id: STATUS.RESOLVED, selected: false },
        ],
        [STATUS.ACTIVE],
      );
    }));

    it('should set form control value and update filter for TYPEID ', fakeAsync(() => {
      testSelectOption(
        component.typeData,
        [
          { id: TYPE.CDI, selected: true },
          { id: TYPE.DCR, selected: false },
          { id: TYPE.UPR, selected: true },
          { id: TYPE.PDI, selected: false },
        ],
        [TYPE.CDI, TYPE.UPR],
      );
    }));

    it('should set form control value and update filter for custom TYPE_COLUMN', fakeAsync(() => {
      const mockType = [
        { id: TYPE.CDI, selected: true },
        { id: TYPE.DCR, selected: false },
        { id: TYPE.UPR, selected: true },
        { id: TYPE.PDI, selected: false },
      ];

      // Create custom column and temporarily assign it to component.typeData
      const customColumn = {
        itemId: ColumnIds.TYPE_COLUMN,
        ids: mockType,
        formControl: new FormControl(''),
      };

      const originalTypeData = component.typeData;
      component.typeData = customColumn;
      testSelectOption(customColumn, mockType, [TYPE.CDI, TYPE.UPR]);
      component.typeData = originalTypeData;
    }));
  });

  describe('search', () => {
    it('should update timeData form control, close filters, and call datasource filter', () => {
      const event = '15:30';
      component.search(event, component.timeData.itemId);
      fixture.detectChanges();
      expect(component.timeData.formControl.value).toBe('15:30');
      expect(closeRowsSpy).toHaveBeenCalled();
      expect(filterUpdateSpy).toHaveBeenCalled();
    });

    it('should close filters, and call datasource filter if column is not timeData', () => {
      component.search(
        null as unknown as KeyboardEvent,
        component.timeData.itemId,
      );
      expect(closeRowsSpy).toHaveBeenCalled();
      expect(filterUpdateSpy).toHaveBeenCalled();
    });
  });

  describe('handleRowExpand', () => {
    xit('should expand the row and have the correct details and color', fakeAsync(() => {
      const num = Math.ceil(
        Math.random() * (MOCK_INTERCEPT_SUMMARY.length - 1),
      );
      const aboveRowData = component.dataSource.data[num];
      component.handleRowExpand(num);
      tick();
      expect(component.dataSource.data[num + 1]).toEqual({
        trackingNumber: '-',
        type: '-',
        date: '-',
        time: '-',
        route: '-',
        status: '-',
        reason: '-',
        instructions: '-',
        primaryColor: aboveRowData.primaryColor,
        displayedData: aboveRowData.type,
        details: aboveRowData,
      });
    }));

    it('should collapse the row and not have the row data in the table', fakeAsync(() => {
      component.dataSource.data = MOCK_INTERCEPT_SUMMARY;
      const tableData = [...MOCK_INTERCEPT_SUMMARY];
      tableData.push({
        trackingNumber: '-',
        type: '-',
        reason: '-',
        date: '-',
        time: '-',
        route: '-',
        status: '-',
        primaryColor: true,
        displayedData: 'a',
      });
      component.dataSource.data = tableData;
      component.handleRowExpand(MOCK_INTERCEPT_SUMMARY.length - 1);
      tick();
      expect(component.dataSource.data.length).toBe(
        MOCK_INTERCEPT_SUMMARY.length,
      );
    }));
  });

  describe('closeAllExpandedRows', () => {
    it('close all rows and remove all rows from table', () => {
      const tableData = [...MOCK_INTERCEPT_SUMMARY];
      tableData.push({
        trackingNumber: '-',
        type: '-',
        reason: '-',
        date: '-',
        time: '-',
        route: '-',
        status: '-',
        primaryColor: true,
        displayedData: 'a',
      });
      tableData.push({
        trackingNumber: '-',
        type: '-',
        reason: '-',
        date: '-',
        time: '-',
        route: '-',
        status: '-',
        primaryColor: false,
        displayedData: 'f',
      });
      component.dataSource.data = tableData;
      component.closeAllExpandedRows();
      component.dataSource.data.forEach((value) => {
        expect(value.trackingNumber !== '-').toBeTrue();
      });
    });
  });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.trackingNumData.formControl.setValue('');
      component.fromDateData.formControl.setValue('');
      component.fromDateData.formControl.markAsUntouched();
      component.toDateData.formControl.setValue('');
      component.toDateData.formControl.markAsUntouched();
      component.timeData.formControl.setValue('');
      component.routeData.formControl.setValue('');
      component.typeData.formControl.setValue('');
      component.reasonData.formControl.setValue('');
      component.statusData.formControl.setValue('');

      expect(component.isFilterEnabled).toBeFalse();
    });

    xit('should enable filter if any text fields are not empty', () => {
      component.trackingNumData.formControl.setValue('');
      component.fromDateData.formControl.setValue('');
      component.fromDateData.formControl.markAsUntouched();
      component.toDateData.formControl.setValue('');
      component.toDateData.formControl.markAsUntouched();
      component.timeData.formControl.setValue('');
      component.routeData.formControl.setValue('');

      const num = Math.ceil(Math.random() * 5);
      switch (num) {
        case 1:
          component.trackingNumData.formControl.setValue('1');
          break;
        case 2:
          component.fromDateData.formControl.setValue('1');
          component.fromDateData.formControl.markAsTouched();
          break;
        case 3:
          component.toDateData.formControl.setValue('1');
          component.toDateData.formControl.markAsTouched();
          break;
        case 4:
          component.timeData.formControl.setValue('1');
          break;
        case 5:
          component.routeData.formControl.setValue('1');
          break;
        case 6:
          component.typeData.formControl.setValue('1');
          break;
        case 7:
          component.statusData.formControl.setValue('1');
      }
      expect(component.isFilterEnabled).toBeTrue();
    });
  });

  describe('exportExcel', () => {
    it('should export excel', () => {});
  });

  describe('filterByColumn', () => {
    it('should filter by TRACKING', () => {
      const result = component['filterByColumn'](
        ColumnIds.TRACKING,
        MOCK_INTERCEPT_SUMMARY[0],
        { trackingNumber: '1ZXA57971308358890' } as unknown as InterceptSummary,
      );

      expect(result).toBeTrue();
    });

    it('should filter by TYPE_COLUMN', () => {
      const result = component['filterByColumn'](
        ColumnIds.TYPE_COLUMN,
        MOCK_INTERCEPT_SUMMARY[0],
        { type: ['PDI'] } as unknown as InterceptSummary,
      );

      expect(result).toBeTrue();
    });
    it('should filter by REASON', () => {
      const result = component['filterByColumn'](
        ColumnIds.REASON,
        MOCK_INTERCEPT_SUMMARY[0],
        { reason: ['Refridgerate'] } as unknown as InterceptSummary,
      );

      expect(result).toBeTrue();
    });
    it('should filter by TIME', () => {
      const result = component['filterByColumn'](
        ColumnIds.TIME,
        MOCK_INTERCEPT_SUMMARY[0],
        { time: '18:53' } as unknown as InterceptSummary,
      );

      expect(result).toBeTrue();
    });

    it('should filter by ROUTE', () => {
      const result = component['filterByColumn'](
        ColumnIds.ROUTE,
        MOCK_INTERCEPT_SUMMARY[0],
        { route: 'PPM' } as unknown as InterceptSummary,
      );

      expect(result).toBeTrue();
    });

    it('should not filter by ROUTE if empty route', () => {
      MOCK_INTERCEPT_SUMMARY[0].route = null as unknown as string;
      const result = component['filterByColumn'](
        ColumnIds.ROUTE,
        MOCK_INTERCEPT_SUMMARY[0],
        { route: 'PPM' } as unknown as InterceptSummary,
      );

      expect(result).toBeFalse();
    });

    it('should filter for random if empty route', () => {
      MOCK_INTERCEPT_SUMMARY[0].route = null as unknown as string;
      const result = component['filterByColumn'](
        'random',
        MOCK_INTERCEPT_SUMMARY[0],
        { route: 'PPM' } as unknown as InterceptSummary,
      );

      expect(result).toBeTrue();
    });
  });
});
