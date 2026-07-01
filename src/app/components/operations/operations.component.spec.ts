import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import { Operations } from 'src/app/core/models/admin/operations.model';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { KeyEntryModalComponent } from '../shared/modal/key-entry-modal/key-entry-modal.component';
import { ArrivePopupComponent } from './arrive/arrive-popup/arrive-popup.component';
import { DepartPopupComponent } from './depart/depart-popup/depart-popup.component';
import { OperationsComponent } from './operations.component';
import { MOCK_ARRIVE_TABLE, OperationsColumnIds } from './operations.constants';

describe('OperationsComponent', () => {
  let component: OperationsComponent;
  let fixture: ComponentFixture<OperationsComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OperationsComponent],
      imports: [MatSortModule],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'createTableColumn',
            'createFilter',
            'exportExcel',
            'searchFilter',
            'clearAllFilters',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(async () => {
    fixture = TestBed.createComponent(OperationsComponent);
    component = fixture.componentInstance;

    component.uldNumberData = {
      itemId: 'test uld number',
      ids: [],
      formControl: new FormControl(''),
    };
    component.uldTypeData = {
      itemId: 'test uld type',
      ids: [],
      formControl: new FormControl(''),
    };
    component.loadCreateDateData = {
      itemId: 'test load create date',
      ids: [],
      formControl: new FormControl(''),
    };
    component.destinationCcData = {
      itemId: 'test destination cc',
      ids: [],
      formControl: new FormControl(''),
    };
    component.destinationSlicData = {
      itemId: 'test destination slic',
      ids: [],
      formControl: new FormControl(''),
    };
    component.destinationSortData = {
      itemId: 'test destination sort',
      ids: [],
      formControl: new FormControl(''),
    };
    component.serviceLevelData = {
      itemId: 'test service level',
      ids: [],
      formControl: new FormControl(''),
    };
    component.dateData = {
      itemId: 'test arrive date',
      ids: [],
      formControl: new FormControl(''),
    };

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    component.dataSource = new MatTableDataSource<Operations>(
      MOCK_ARRIVE_TABLE,
    );

    fixture.detectChanges();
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
    it('should search for the entered keyword', () => {
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [
          component.uldNumberData,
          component.destinationCcData,
          component.destinationSlicData,
          component.loadCreateDateData,
          component.dateData,
        ],
        component.dataSource,
        [
          component.uldTypeData,
          component.destinationSortData,
          component.serviceLevelData,
        ],
      );
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filters', () => {
      component.clearAllFilters();
      expect(commonUtilSpy.clearAllFilters).toHaveBeenCalledWith(
        component.dataSource,
        component.dataSource.data,
        [
          component.uldNumberData.formControl,
          component.destinationCcData.formControl,
          component.destinationSlicData.formControl,
          component.loadCreateDateData.formControl,
          component.dateData.formControl,
        ],
        [
          component.uldTypeData,
          component.destinationSortData,
          component.serviceLevelData,
        ],
      );
    });
  });

  describe('onStatusChangeForDropdowns', () => {
    it('should change status when ULD_TYPE dropdown options change', () => {
      const field: TableColumn = {
        itemId: OperationsColumnIds.ULD_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when DESTINATION_SORT dropdown options change', () => {
      const field: TableColumn = {
        itemId: OperationsColumnIds.DESTINATION_SORT,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when SERVICE_LEVEL dropdown options change', () => {
      const field: TableColumn = {
        itemId: OperationsColumnIds.SERVICE_LEVEL,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change', () => {
      const field: TableColumn = {
        itemId: 'test',
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('openArrivePopup', () => {
    it('should open arrive modal with correct options', () => {
      component.openArrivePopup(MOCK_ARRIVE_TABLE[0]);
      expect(dialogSpy.open).toHaveBeenCalledWith(ArrivePopupComponent, {
        width: '22.75rem',
        height: '18.94rem',
        autoFocus: false,
      });
    });
  });
  describe('openDepartPopup', () => {
    it('should open depart modal with correct options', () => {
      component.openDepartPopup(MOCK_ARRIVE_TABLE[0]);
      expect(dialogSpy.open).toHaveBeenCalledWith(DepartPopupComponent, {
        width: '22.75rem',
        height: '17.94rem',
        autoFocus: false,
      });
    });
  });
  describe('addKeyEntry', () => {
    it('should open addKeyEntry modal with correct options', () => {
      component.addKeyEntry();
      expect(dialogSpy.open).toHaveBeenCalledWith(KeyEntryModalComponent, {
        width: '51.19rem',
        height: '37.88rem',
        data: { operationType: component.operationType },
      });
    });
  });
  describe('addKeyEntry', () => {
    it('should open addKeyEntry modal with correct options', () => {
      component.addKeyEntry();
      expect(dialogSpy.open).toHaveBeenCalledWith(KeyEntryModalComponent, {
        width: '51.19rem',
        height: '37.88rem',
        data: { operationType: component.operationType },
      });
    });
  });
  describe('onSortChange', () => {
    it('should sort column when sorting button click', () => {
      component.onSortChange('date');
      expect(component.isDateSorted).toBeTrue();
    });
  });
});
