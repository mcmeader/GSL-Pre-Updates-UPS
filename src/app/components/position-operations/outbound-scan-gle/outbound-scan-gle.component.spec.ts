import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import type { TableColumn } from '@common-models/table-column.model';
import type { OutboundScan } from '@models/position-operations/outbound-gle.model';
import { OutboundGLEService } from '@services/position-operations/outbound-gle/outbound-gle.service';
import { CommonUtils } from '@utils/common/common.utils';
import { BehaviorSubject, of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { OutboundScanTableComponent } from './outbound-scan-table.component';
import {
  ColumnIds,
  MOCK_GET_OUTBOUND_GLE_RESPONSE,
  MOCK_TABLE_CONSTS,
} from './outbound-scan-table.constant';

describe('OutboundScanTableComponent', () => {
  let component: OutboundScanTableComponent;
  let fixture: ComponentFixture<OutboundScanTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let dialogSpy: MockedObject<MatDialog>;
  let outboundGleServiceSpy: MockedObject<OutboundGLEService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [OutboundScanTableComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: OutboundGLEService,
          useValue: jasmine.createSpyObj(OutboundGLEService, ['getOpenULOs']),
        },
        {
          useValue: {
            transferUld$: new BehaviorSubject({
              transfer: true,
            }),
            newUld$: new BehaviorSubject({
              newUld: true,
            }),
            editUld$: new BehaviorSubject({
              editUld: true,
            }),
            deleteUld$: new BehaviorSubject({
              delete: true,
            }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(OutboundScanTableComponent);
    component = fixture.componentInstance;

    outboundGleServiceSpy = TestBed.inject(
      OutboundGLEService,
    ) as MockedObject<OutboundGLEService>;
    outboundGleServiceSpy.getOpenULOs.mockReturnValue(
      of(MOCK_GET_OUTBOUND_GLE_RESPONSE),
    );
    component.dataSource.data = MOCK_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of({}),
    } as MatDialogRef<typeof component>);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('exportExcel', () => {
    it('should export excel file', () => {
      const spyOnExportExcel = vi.spyOn(commonUtilSpy, 'exportExcel');
      component.exportExcel();
      expect(spyOnExportExcel).toHaveBeenCalled();
    });
  });
  describe('search', () => {
    it('should search for given string', () => {
      vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filters', () => {
      const spyOnClearFilter = vi.spyOn(commonUtilSpy, 'clearAllFilters');
      component.clearAllFilters();
      expect(spyOnClearFilter).toHaveBeenCalledWith(
        component.dataSource,
        MOCK_TABLE_CONSTS,
        [
          component.equipmentNumberData.formControl,
          component.equipmentTypeData.formControl,
          component.sealNumberData.formControl,
          component.createSortData.formControl,
          component.sortData.formControl,
          component.loadNameData.formControl,
          component.loadChartData.formControl,
          component.movementData.formControl,
          component.parentUldData.formControl,
          component.typeData.formControl,
        ],
      );
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change and set EQUIPMENT_TYPE formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.EQUIPMENT_TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set SORT formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.SORT,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
    it('should change status when dropdown options change and set TYPE formControl value', () => {
      const field: TableColumn = {
        itemId: ColumnIds.TYPE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('getSort', () => {
    it('should get appropriate sort from SUNRISE accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Sunrise - S',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('S');
    });

    it('should get appropriate sort from MORNING accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Morning - M',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('M');
    });

    it('should get appropriate sort from DAY accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Day - D',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('D');
    });

    it('should get appropriate sort from TWILIGHT accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Twilight - T',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('T');
    });

    it('should get appropriate sort from NIGHT accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Night - N',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('N');
    });

    it('should get appropriate sort from PRELOAD accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Preload - P',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('P');
    });

    it('should get appropriate sort from SUNRISE accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Local - L',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('L');
    });

    it('should get appropriate sort from Afternoon accronym', () => {
      const outboundScanData: OutboundScan = {
        sort: 'Afternoon - A',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('A');
    });

    it('should get nothing if not an existing sort ', () => {
      const outboundScanData: OutboundScan = {
        sort: '1232432',
      } as OutboundScan;
      const result = component.getSort(outboundScanData);
      expect(result).toBe('');
    });
  });
  describe('createFilter', () => {
    it("should check createFilter value for 'equipmentNumber' field", () => {
      const filterQuery = JSON.stringify({ equipmentNumber: 'B7040S92WQ0' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
    it("should check createFilter value for 'createSortDate' field", () => {
      const filterQuery = JSON.stringify({ createSortDate: 'May 10, 2023' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
    it("should check createFilter value for 'equipmentType' field", () => {
      const filterQuery = JSON.stringify({ equipmentType: 'Container - C' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
  });
  // describe('openTransferUldModal', () => {
  //   it('should open Transfer Uld modal with correct options', () => {
  //     dialogSpy.open.and.returnValue({
  //       afterClosed: () =>
  //         of({
  //           transfer: {
  //             equipmentNumber: 'test1',
  //             equipmentType: 'Container - C',
  //           },
  //         }),
  //     } as MatDialogRef<typeof component>);

  //     component.openTransferUldModal();
  //     expect(dialogSpy.open).toHaveBeenCalledWith(TransferUldModalComponent, {
  //       width: '34.25rem',
  //       disableClose: true,
  //     });
  //   });
  // });
  // describe('newUldModal', () => {
  //   it('should open New ULD Uld modal with correct options', () => {
  //     dialogSpy.open.and.returnValue({
  //       afterClosed: () =>
  //         of({
  //           newUld: {
  //             equipmentNumber: 'test1',
  //             equipmentType: 'Container - C',
  //           },
  //         }),
  //     } as MatDialogRef<typeof component>);

  //     component.newUldModal();
  //     expect(dialogSpy.open).toHaveBeenCalledWith(AddEditUldModalComponent, {
  //       width: '34.25rem',
  //       disableClose: true,
  //       autoFocus: false,
  //       data: {
  //         formData: { sortDate: undefined, sort: 'Sunrise - S' },
  //         currentStep: 1,
  //       },
  //     });
  //   });
  // });
});
