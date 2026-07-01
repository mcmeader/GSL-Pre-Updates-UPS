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
import { RevenueRecoveryService } from 'src/app/core/services/revenue-recovery/revenue-recovery/revenue-recovery.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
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
} from './world-wide-express-freight-table.constant';

describe('WorldWideExpressFreightTableComponent', () => {
  let component: WorldWideExpressFreightTableComponent;
  let fixture: ComponentFixture<WorldWideExpressFreightTableComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let revenueRecoveryService: jasmine.SpyObj<RevenueRecoveryService>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WorldWideExpressFreightTableComponent],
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
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    revenueRecoveryService = TestBed.inject(
      RevenueRecoveryService,
    ) as jasmine.SpyObj<RevenueRecoveryService>;
    revenueRecoveryService.getIntercepts.and.returnValue(
      of(interceptSummaryResponse),
    );
    revenueRecoveryService.getCountryLimits.and.returnValue(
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
      spyOn(component, 'search');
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
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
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
      expect(component.form.invalid).toBeTrue();
    });
  });
  describe('submitRequest', () => {
    it('should get RevenueRecovery data when submit button click', () => {
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      const formRequestData = [{ ...MOCK_TABLE_CONSTS[0], weight: '10' }];
      component.submitRequest(formRequestData);
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalled();
    });
  });
  describe('openPackageInterceptPopup', () => {
    it('should open PackageIntercept Popup', () => {
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      dialogSpy.open.and.returnValue({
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
