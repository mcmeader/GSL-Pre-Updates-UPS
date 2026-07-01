import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { DeliveryManifest } from 'src/app/core/models/reports/reports.model';
import { OnRoadOperationsService } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service';
import { mockDeliveryManifestRoutes } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { DeliveryManifestComponent } from './delivery-manifest.component';
import { PDF_REPORT } from './delivery-manifest.constants';

describe('DeliveryManifestComponent', () => {
  let component: DeliveryManifestComponent;
  let fixture: ComponentFixture<DeliveryManifestComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    date: new FormControl(new Date()),
    reportFormat: new FormControl(Options.CSV),
  });
  let onRoadServiceSpy: jasmine.SpyObj<OnRoadOperationsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [DeliveryManifestComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: dialogData,
        },
        {
          provide: MatDialogRef,
          useValue: mockDialogRef,
        },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: OnRoadOperationsService,
          useValue: jasmine.createSpyObj(OnRoadOperationsService, [
            'getDeliveryManifestRoutes',
            'getDeliveryManifestReport',
          ]),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, [
            'exportCSVReport',
            'exportPdfReport',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'exportExcel',
            'getFormattedDate',
            'openExitModal',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DeliveryManifestComponent);
    component = fixture.componentInstance;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    onRoadServiceSpy = TestBed.inject(
      OnRoadOperationsService,
    ) as jasmine.SpyObj<OnRoadOperationsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    onRoadServiceSpy.getDeliveryManifestRoutes.and.returnValue(
      of({
        response: {
          deliveryManifestRoutes: mockDeliveryManifestRoutes,
        },
      }),
    );
    onRoadServiceSpy.getDeliveryManifestReport.and.returnValue(of());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.deliveryManifestForm).toBeTruthy();
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.deliveryManifestForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.deliveryManifestForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('getFieldIndex', () => {
    it('should get index for given field', () => {
      const result = component.getFieldIndex(PDF_REPORT.DATA_FIELDS[0], 0, '/');
      expect(result).toBe('routeId');
    });
  });

  describe('groupByStop', () => {
    it('should get group by given stop', () => {
      const deliveryManifest: DeliveryManifest[] = [];
      const result = component.groupByStop(deliveryManifest);
      expect(result).toBeTruthy();
    });
  });
});
