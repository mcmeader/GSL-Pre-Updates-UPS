import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { RevenueRecoveryService } from 'src/app/core/services/revenue-recovery/revenue-recovery/revenue-recovery.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TableFilterUtilsService } from 'src/app/core/utils/table-filter/table-filter-utils.service';
import {
  interceptSummaryResponse,
  MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE,
  MOCK_WEIGTH_AUDIT_REQUEST,
} from '../../shared/mock-api-return-values.constants';
import { PackageInterceptConfirmationModalComponent } from '../package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import { WeightAuditComponent } from './weight-audit.component';
import { ColumnIds, MOCK_TABLE_CONSTS } from './weight-audit.constants';

describe('WeightAuditComponent', () => {
  let component: WeightAuditComponent;
  let fixture: ComponentFixture<WeightAuditComponent>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let revenueRecoveryService: jasmine.SpyObj<RevenueRecoveryService>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [WeightAuditComponent],
      providers: [
        FormBuilder,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'searchFilter',
            'clearAllFilters',
            'updateLoadingModal',
            'updateBannerType',
            'getDateFromString',
            'generateUploadString',
          ]),
        },
        {
          provide: TableFilterUtilsService,
          useValue: jasmine.createSpyObj(TableFilterUtilsService, [
            'createCustomFilter',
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
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(WeightAuditComponent);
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
  describe('submit', () => {
    it('should submit form data to table when submit is clicked', () => {
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      component.form.patchValue({
        sortDate: new Date(),
        trackingNumbers: '1234567887654321123',
        sortCode: 'D1',
        weight: 10,
      });
      component.clickSubmit();
      expect(component.isFormSubmitted()).toBeTrue();
    });
  });
  describe('submitRequest', () => {
    it('should get RevenueRecovery data when submit button click', () => {
      revenueRecoveryService.getRevenueRecovery.and.returnValue(
        of(MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE),
      );
      component.submitRequest(MOCK_TABLE_CONSTS);
      expect(component.form.invalid).toBeTrue();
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
        MOCK_WEIGTH_AUDIT_REQUEST,
        MOCK_TABLE_CONSTS,
      );
      expect(matDialogSpy.open).toHaveBeenCalledWith(
        PackageInterceptConfirmationModalComponent,
        {
          minWidth: 390,
          disableClose: true,
          data: {
            trackingNumber: '1Z6568YY1200043222',
            isLocalIntercept: false,
          },
        },
      );
    });
  });
  describe('sizeAuditFileUpload', () => {
    it('should upload content', () => {
      revenueRecoveryService.revenueRecoveryFileUpload.and.returnValue(
        of({
          deviceStatus: '200',
          code: 200,
          response: {
            success: true,
            msgName: '',
            resultMessages: '',
            itemsReceived: '',
            itemsAccepted: '',
            itemsRejected: '',
            itemsNonProcessed: '',
          },
        } as any),
      );

      const fileContent = {
        allFileData: [],
        trackingNumbers: '1ZLBSXDW5284617679',
      };
      component.weightAuditFileUpload(fileContent);
      expect(commonUtilSpy.generateUploadString).toHaveBeenCalled();
    });
  });
});
