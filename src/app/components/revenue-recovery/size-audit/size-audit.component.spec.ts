import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl } from '@angular/forms';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import type { TableColumn } from '@common-models/table-column.model';
import { RevenueRecoveryService } from '@services/revenue-recovery/revenue-recovery/revenue-recovery.service';
import {
  interceptSummaryResponse,
  MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE,
  MOCK_SIZE_AUDIT_REQUEST,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import type { MockedObject } from 'vitest';
import { ColumnIds, MOCK_TABLE_CONSTS } from '../size-audit.constants';
import { SizeAuditTableComponent } from './size-audit-table.component';

describe('SizeAuditTableComponent', () => {
  let component: SizeAuditTableComponent;
  let fixture: ComponentFixture<SizeAuditTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let revenueRecoveryService: MockedObject<RevenueRecoveryService>;
  let matDialogSpy: MockedObject<MatDialog>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [SizeAuditTableComponent],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'searchFilter',
            'clearAllFilters',
            'updateLoadingModal',
            'createFilter',
            'updateBannerType',
            'getDateFromString',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: RevenueRecoveryService,
          useValue: jasmine.createSpyObj(RevenueRecoveryService, [
            'getRevenueRecovery',
            'getIntercepts',
            'revenueRecoveryFileUpload',
          ]),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(SizeAuditTableComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    revenueRecoveryService = TestBed.inject(
      RevenueRecoveryService,
    ) as MockedObject<RevenueRecoveryService>;
    revenueRecoveryService.getIntercepts.mockReturnValue(
      of(interceptSummaryResponse),
    );
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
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
        component.tableData(),
        [
          component.trackingNumber.formControl,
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
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      vi.spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('submit', () => {
    it('should get RevenueRecovery data when submit button click', () => {
      revenueRecoveryService.getRevenueRecovery.mockReturnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      component.submitRequest(MOCK_TABLE_CONSTS);
      expect(component.form.invalid).toBe(true);
    });
  });
  describe('openPackageInterceptPopup', () => {
    it('should open PackageIntercept Popup', () => {
      revenueRecoveryService.getRevenueRecovery.mockReturnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      matDialogSpy.open.mockReturnValue({
        afterClosed: () => of('yes'),
      } as MatDialogRef<typeof component>);
      component.openPackageInterceptPopup(
        MOCK_SIZE_AUDIT_REQUEST,
        MOCK_TABLE_CONSTS,
      );
      expect(matDialogSpy.open).toHaveBeenCalledWith(
        PackageInterceptConfirmationModalComponent,
        {
          minWidth: 390,
          disableClose: true,
          data: {
            trackingNumber: '1ZLBSXDW5284617679',
            isLocalIntercept: false,
          },
        },
      );
    });
  });
  describe('sizeAuditFileUpload', () => {
    it('should upload content', () => {
      revenueRecoveryService.revenueRecoveryFileUpload.mockReturnValue(of());
      const fileContent = {
        allFileData: [],
        trackingNumbers: '1ZLBSXDW5284617679',
      };
      component.sizeAuditFileUpload(fileContent);
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalled();
    });
  });
});
