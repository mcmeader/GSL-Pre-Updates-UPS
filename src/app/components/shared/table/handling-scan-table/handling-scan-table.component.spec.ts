import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { FileUploadResponse } from 'src/app/core/models/revenue-recovery/revenue-recovery';
import { RevenueRecoveryService } from 'src/app/core/services/revenue-recovery/revenue-recovery/revenue-recovery.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  interceptSummaryResponse,
  MOCK_ADDITIONAL_HANDLING_REQUEST,
  MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE,
} from '../../mock-api-return-values.constants';
import { HandlingScanTableComponent } from './handling-scan-table.component';
import { ColumnIds, MOCK_TABLE_CONSTS } from './handling-scan-table.constant';

describe('HandlingScanTableComponent', () => {
  let component: HandlingScanTableComponent;
  let fixture: ComponentFixture<HandlingScanTableComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let revenueRecoveryService: jasmine.SpyObj<RevenueRecoveryService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HandlingScanTableComponent],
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
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    revenueRecoveryService = TestBed.inject(
      RevenueRecoveryService,
    ) as jasmine.SpyObj<RevenueRecoveryService>;
    revenueRecoveryService.getIntercepts.and.returnValue(
      of(interceptSummaryResponse),
    );
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('search', () => {
    it('should search for given string', () => {
      spyOn(commonUtilSpy, 'searchFilter');
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all filters', () => {
      const spyOnClearFilter = spyOn(commonUtilSpy, 'clearAllFilters');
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
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });

  describe('createFilter', () => {
    //TODO: Fix this test
    xit("should check createFilter value for 'trackingNumber' field", () => {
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
  describe('submit', () => {
    it('should get RevenueRecovery data when submit button click', () => {
      const spyOnUpdateBannerType = spyOn(commonUtilSpy, 'updateBannerType');
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      component.submit(MOCK_TABLE_CONSTS);
      expect(spyOnUpdateBannerType).toHaveBeenCalled();
    });
  });
  describe('openPackageInterceptPopup', () => {
    it('should open PackageIntercept Popup', () => {
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      matDialogSpy.open.and.returnValue({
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
      revenueRecoveryService.revenueRecoveryFileUpload.and.returnValue(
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
