import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { EndOutboundScanGleService } from '@services/position-operations/end-outbound-scan-gle/end-outbound-scan-gle.service';
import { mockMovements } from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ConfirmEndOfOutboundModalComponent } from 'src/app/components/position-operations/end-outbound-scan-gle/confirm-end-of-outbound-modal/confirm-end-of-outbound-modal.component';
import type { MockedObject } from 'vitest';
import { EndOutboundScanTableComponent } from './end-outbound-scan-table.component';
import {
  EXCEL_FILE_NAME,
  MOCK_TABLE_CONSTS,
} from './end-outbound-scan-table.constant';

describe('EndOutboundScanTableComponent', () => {
  let component: EndOutboundScanTableComponent;
  let fixture: ComponentFixture<EndOutboundScanTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let matDialogSpy: MockedObject<MatDialog>;
  let endOutboundScanGleService: MockedObject<EndOutboundScanGleService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [EndOutboundScanTableComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provides: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'clearAllFilters',
            'exportExcel',
          ]),
        },
        {
          provide: EndOutboundScanGleService,
          useValue: jasmine.createSpyObj(EndOutboundScanGleService, [
            'getStoppableMovements',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(EndOutboundScanTableComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    endOutboundScanGleService = TestBed.inject(
      EndOutboundScanGleService,
    ) as MockedObject<EndOutboundScanGleService>;
    endOutboundScanGleService.getStoppableMovements.mockReturnValue(
      of({
        response: {
          mvmts: mockMovements,
        },
        status: 'ok',
        code: 200,
      }),
    );
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      const spy = vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(spy).toHaveBeenCalledWith(
        [component.movementData, component.departDate],
        component.dataSource,
      );
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.movementData.formControl.value).toBe('');
      expect(component.departDate.formControl.value).toBe('');
    });
  });
  describe('exportExcel', () => {
    it('should open excel sheet', () => {
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('end-outbound-scan-data');
    });
  });
  describe('action', () => {
    it('should open confirmation dialog', () => {
      const mockData = MOCK_TABLE_CONSTS[0];
      component.action(mockData, 0);
      expect(matDialogSpy.open).toHaveBeenCalledWith(
        ConfirmEndOfOutboundModalComponent,
        {
          width: '24.38rem',
          disableClose: true,
          autoFocus: false,
          data: { ...mockData, index: 0 },
        },
      );
    });
  });
  describe('deleteOutboundScan', () => {
    it('should delete Outbound Scan', () => {
      component.deleteOutboundScan(0);
      expect(component.dataSource.data.length).toBe(0);
    });
  });
  describe('createFilter', () => {
    it("should check createFilter value for 'movement' field", () => {
      const filterQuery = JSON.stringify({ movement: 'NOTEMA1' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
    it("should check createFilter value for 'departDate' field", () => {
      const filterQuery = JSON.stringify({ departDate: 'May 08, 2023' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBe(true);
    });
  });
});
