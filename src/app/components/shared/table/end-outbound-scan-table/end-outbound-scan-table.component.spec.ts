import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import { ConfirmEndOfOutboundModalComponent } from 'src/app/components/position-operations/end-outbound-scan-gle/confirm-end-of-outbound-modal/confirm-end-of-outbound-modal.component';
import { EndOutboundScanGleService } from 'src/app/core/services/position-operations/end-outbound-scan-gle/end-outbound-scan-gle.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { mockMovements } from '../../mock-api-return-values.constants';
import { EndOutboundScanTableComponent } from './end-outbound-scan-table.component';
import {
  EXCEL_FILE_NAME,
  MOCK_TABLE_CONSTS,
} from './end-outbound-scan-table.constant';

describe('EndOutboundScanTableComponent', () => {
  let component: EndOutboundScanTableComponent;
  let fixture: ComponentFixture<EndOutboundScanTableComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let endOutboundScanGleService: jasmine.SpyObj<EndOutboundScanGleService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [EndOutboundScanTableComponent],
      imports: [],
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
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    endOutboundScanGleService = TestBed.inject(
      EndOutboundScanGleService,
    ) as jasmine.SpyObj<EndOutboundScanGleService>;
    endOutboundScanGleService.getStoppableMovements.and.returnValue(
      of({
        response: {
          mvmts: mockMovements,
        },
        status: 'ok',
        code: 200,
      }),
    );
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      const spy = spyOn(commonUtilSpy, 'searchFilter');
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
      expect(result).toBeTrue();
    });
    it("should check createFilter value for 'departDate' field", () => {
      const filterQuery = JSON.stringify({ departDate: 'May 08, 2023' });
      const result = component['createFilter']()(
        MOCK_TABLE_CONSTS[0],
        filterQuery,
      );
      expect(result).toBeTrue();
    });
  });
});
