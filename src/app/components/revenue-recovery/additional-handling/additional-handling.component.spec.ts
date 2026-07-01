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
import type { FileUploadResponse } from '@models/revenue-recovery/revenue-recovery';
import { RevenueRecoveryService } from '@services/revenue-recovery/revenue-recovery/revenue-recovery.service';
import {
  interceptSummaryResponse,
  MOCK_ADDITIONAL_HANDLING_REQUEST,
  MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import type { MockedObject } from 'vitest';
import { ColumnIds, MOCK_TABLE_CONSTS } from '../handling-scan-table.constant';
import { HandlingScanTableComponent } from './handling-scan-table.component';

describe('HandlingScanTableComponent', () => {
  let component: HandlingScanTableComponent;
  let fixture: ComponentFixture<HandlingScanTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let revenueRecoveryService: MockedObject<RevenueRecoveryService>;
  let matDialogSpy: MockedObject<MatDialog>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [HandlingScanTableComponent],
      providers: [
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
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
        FormBuilder,
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(HandlingScanTableComponent);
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
      vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filters', () => {
      const spyOnClearFilter = vi.spyOn(commonUtilSpy, 'clearAllFilters');
      component.clearAllFilters();
      expect(spyOnClearFilter).toHaveBeenCalled();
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

  describe('createFilter', () => {
    //TODO: Fix this test
    it.skip("should check createFilter value for 'trackingNumber' field", () => {
      const filterQuery = JSON.stringify({ trackingNumber: '1Z937254729' });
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
  describe('submit', () => {
    it('should get RevenueRecovery data when submit button click', () => {
      const spyOnUpdateBannerType = vi.spyOn(commonUtilSpy, 'updateBannerType');
      revenueRecoveryService.getRevenueRecovery.mockReturnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      component.submit(MOCK_TABLE_CONSTS);
      expect(spyOnUpdateBannerType).toHaveBeenCalled();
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
        MOCK_ADDITIONAL_HANDLING_REQUEST,
        MOCK_TABLE_CONSTS[0],
      );
      expect(matDialogSpy.open).toHaveBeenCalledWith(
        PackageInterceptConfirmationModalComponent,
        {
          width: '24.38rem',
          disableClose: true,
          data: {
            trackingNumber: '1ZLBSXDW5284617679',
            isLocalIntercept: false,
          },
        },
      );
    });
  });
  describe('additionHandlingFileUpload', () => {
    it('should upload content', () => {
      revenueRecoveryService.revenueRecoveryFileUpload.mockReturnValue(
        of({} as FileUploadResponse),
      );
      const fileContent = {
        allFileData: [],
        trackingNumbers: '1ZLBSXDW5284617679',
      };
      component.additionHandlingFileUpload(fileContent);
      expect(component.form.value).toBeDefined();
    });
  });
});
