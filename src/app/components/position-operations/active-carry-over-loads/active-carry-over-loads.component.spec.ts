import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatSortModule } from '@angular/material/sort';
import { ActiveCarryOverLoadsService } from '@services/position-operations/active-carry-over-loads/active-carry-over-loads.service';
import {
  MOCK_CARRY_OVER_LOADS,
  MOCK_GET_ACTIVE_LOADS_RESPONSE,
  MOCK_USER,
} from '@shared/mock-api-return-values.constants';
import { CarryOverLoadsUtils } from '@utils/carry-over-loads/carry-over-loads.utils';
import { CommonUtils } from '@utils/common/common.utils';
import { TableFilterUtilsService } from '@utils/table-filter/table-filter-utils.service';
import { of } from 'rxjs';
import { UldCountModalComponent } from 'src/app/components/position-operations/active-carry-over-loads/uld-count-modal/uld-count-modal.component';
import type { MockedObject } from 'vitest';
import { ActiveCarryOverLoadsTableComponent } from './active-carry-over-loads-table.component';
import { ColumnIds } from './active-carry-over-loads.constant';

import { ActivatedRoute } from '@angular/router';
import { UserService } from '@services/admin/user/user.service';

describe('ActiveCarryOverLoadsTableComponent', () => {
  let component: ActiveCarryOverLoadsTableComponent;
  let fixture: ComponentFixture<ActiveCarryOverLoadsTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let dialogSpy: MockedObject<MatDialog>;
  let activeCarryOverLoadsServiceSpy: MockedObject<ActiveCarryOverLoadsService>;
  let carryOverLoadUtilsSpy: MockedObject<CarryOverLoadsUtils>;
  let serviceProviderSpy: MockedObject<RuntimeServiceProvider>;
  let userServiceSpy: MockedObject<UserService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [MatSortModule, ActiveCarryOverLoadsTableComponent],
      providers: [
        {
          provides: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['clearAllFilters']),
        },
        {
          provides: TableFilterUtilsService,
          useValue: jasmine.createSpyObj(TableFilterUtilsService, [
            'createCustomFilter',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: ActiveCarryOverLoadsService,
          useValue: jasmine.createSpyObj(ActiveCarryOverLoadsService, [
            'getActiveLoads',
          ]),
        },
        {
          provide: CarryOverLoadsUtils,
          useValue: jasmine.createSpyObj(CarryOverLoadsUtils, ['closeTheLoad']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
        {
          provide: ActivatedRoute,
          useValue: jasmine.createSpyObj(ActivatedRoute, ['params']),
        },
        FormBuilder,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ActiveCarryOverLoadsTableComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    userServiceSpy = TestBed.inject(UserService) as MockedObject<UserService>;
    userServiceSpy.getCurrentUser$.mockReturnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as MockedObject<RuntimeServiceProvider>;
    serviceProviderSpy.getService.mockReturnValue(of(userServiceSpy));
    activeCarryOverLoadsServiceSpy = TestBed.inject(
      ActiveCarryOverLoadsService,
    ) as MockedObject<ActiveCarryOverLoadsService>;
    carryOverLoadUtilsSpy = TestBed.inject(
      CarryOverLoadsUtils,
    ) as MockedObject<CarryOverLoadsUtils>;

    activeCarryOverLoadsServiceSpy.getActiveLoads.mockReturnValue(
      of(MOCK_GET_ACTIVE_LOADS_RESPONSE),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change and set ULD_TYPE formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.ULD_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set ORIGIN_SORT formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.ORIGIN_SORT,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      const spy = vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(spy).toHaveBeenCalledWith(
        [
          component.uldNumberData,
          component.sealNumberData,
          component.loadKeyData,
          component.loadChartData,
          component.movementData,
          component.pkgCountData,
          component.loadCreateData,
        ],
        component.dataSource,
        [component.uldTypeData, component.originSortData],
      );
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.uldNumberData.formControl.value).toBe('');
      expect(component.sealNumberData.formControl.value).toBe('');
      expect(component.loadKeyData.formControl.value).toBe('');
      expect(component.loadChartData.formControl.value).toBe('');
      expect(component.movementData.formControl.value).toBe('');
      expect(component.pkgCountData.formControl.value).toBe('');
      expect(component.loadCreateData.formControl.value).toBe('');
    });
  });

  // describe('sortDataSource', () => {
  //   it('should sort data in ascending order', () => {
  //     component.sortDataSource('uldNumber', 'asc');
  //     expect(component.dataSource.data).toEqual(getSortedData('asc'));
  //   });
  //   it('should sort data in descending order', () => {
  //     component.sortDataSource('uldNumber', 'desc');
  //     expect(component.dataSource.data).toEqual(getSortedData('desc'));
  //   });
  // });
  describe('openUldCountPopup', () => {
    it('should open uld count modal with correct options', () => {
      component.openUldCountPopup(MOCK_CARRY_OVER_LOADS[0]);
      expect(dialogSpy.open).toHaveBeenCalledWith(UldCountModalComponent, {
        width: '88.75rem',
        disableClose: true,
        data: { ...MOCK_CARRY_OVER_LOADS[0], selectedUldNumberIndex: null },
      });
    });
  });
  describe('submit', () => {
    it('should remove selectedRow from table and reset form when submit click', () => {
      const formReset = vi.spyOn(component['carryLoadsForm'], 'reset');
      carryOverLoadUtilsSpy.closeTheLoad.mockReturnValue(
        of(MOCK_GET_ACTIVE_LOADS_RESPONSE),
      );
      component.submit();
      expect(formReset).toHaveBeenCalled();
      expect(component.selectedUldNumberIndex).toBeNull();
      expect(carryOverLoadUtilsSpy.closeTheLoad).toHaveBeenCalled();
    });
  });
  // describe('redirectToOutboundGle', () => {
  //   it('should redirect To OutboundGle when uldNumber hyperlink click', () => {
  //     const spyNavigateByUrl = spyOn(component['_router'], 'navigateByUrl');
  //     component.redirectToOutboundGle();
  //     expect(spyNavigateByUrl).toHaveBeenCalled();
  //   });
  // });
});
