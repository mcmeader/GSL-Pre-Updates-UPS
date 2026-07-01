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
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import type { MockedObject } from 'vitest';
import {
  interceptSummaryResponse,
  MOCK_COUNTRY_LIMITS,
  MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE,
  MOCK_WWEF_REQUEST,
} from '../../mock-api-return-values.constants';
import { WorldWideExpressFreightTableComponent } from './world-wide-express-freight-table.component';
import {
  ColumnIds,
  MOCK_TABLE_CONSTS,
} from './world-wide-express-freight.constant';

describe('WorldWideExpressFreightTableComponent', () => {
  let component: WorldWideExpressFreightTableComponent;
  let fixture: ComponentFixture<WorldWideExpressFreightTableComponent>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let dialogSpy: MockedObject<MatDialog>;
  let revenueRecoveryService: MockedObject<RevenueRecoveryService>;
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [WorldWideExpressFreightTableComponent],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'afterClosed']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'searchFilter',
            'clearAllFilters',
            'updateLoadingModal',
            'updateBannerType',
            'openWarningModal',
            'getDateFromString',
          ]),
        },
        {
          provide: RevenueRecoveryService,
          useValue: jasmine.createSpyObj(RevenueRecoveryService, [
            'getRevenueRecovery',
            'getIntercepts',
            'revenueRecoveryFileUpload',
            'getCountryLimits',
          ]),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WorldWideExpressFreightTableComponent);
    component = fixture.componentInstance;
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_TABLE_CONSTS;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    revenueRecoveryService = TestBed.inject(
      RevenueRecoveryService,
    ) as MockedObject<RevenueRecoveryService>;
    revenueRecoveryService.getIntercepts.mockReturnValue(
      of(interceptSummaryResponse),
    );
    revenueRecoveryService.getCountryLimits.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        deviceStatus: 'Active',
        response: { countryLimits: MOCK_COUNTRY_LIMITS },
      }),
    );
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
      expect(commonUtilSpy.clearAllFilters).toHaveBeenCalled();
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
    it("should check createFilter value for 'trackingNumber' field", () => {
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
  describe('dimensionExceed', () => {
    // it('should open dimension exceed modal with correct options', () => {
    //   commonUtilSpy.openWarningModal.and.returnValue({
    //     afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    //   } as MatDialogRef<WarningModalComponent, unknown>);
    //   component.dimensionExceed();
    //   expect(commonUtilSpy.openWarningModal).toHaveBeenCalled();
    // });
  });
  describe('submit', () => {
    it('should submit form data to table when submit is clicked', () => {
      revenueRecoveryService.getRevenueRecovery.mockReturnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      component.form.patchValue({
        sortDate: new Date(),
        trackingNumbers: '1234567887654321123',
        sortCode: 'D1',
        destination: 'AT',
        length: 10,
        width: 10,
        height: 10,
        weight: '10',
      });
      component.submit();
      expect(component.form.invalid).toBe(true);
    });
  });
  describe('submitRequest', () => {
    it('should get RevenueRecovery data when submit button click', () => {
      revenueRecoveryService.getRevenueRecovery.mockReturnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      const formRequestData = [{ ...MOCK_TABLE_CONSTS[0], weight: '10' }];
      component.submitRequest(formRequestData);
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalled();
    });
  });
  describe('openPackageInterceptPopup', () => {
    it('should open PackageIntercept Popup', () => {
      revenueRecoveryService.getRevenueRecovery.mockReturnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      dialogSpy.open.mockReturnValue({
        afterClosed: () => of('yes'),
      } as MatDialogRef<typeof component>);
      component.openPackageInterceptPopup(MOCK_WWEF_REQUEST, MOCK_TABLE_CONSTS);
      expect(dialogSpy.open).toHaveBeenCalledWith(
        PackageInterceptConfirmationModalComponent,
        {
          width: '24.4rem',
          disableClose: true,
          data: {
            trackingNumber: '1Z6568YY1200043222',
            isLocalIntercept: false,
          },
        },
      );
    });
  });
});
