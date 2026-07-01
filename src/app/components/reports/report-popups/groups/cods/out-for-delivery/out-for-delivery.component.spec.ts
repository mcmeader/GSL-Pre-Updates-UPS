import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  TestBed,
  fakeAsync,
  tick,
} from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import { CodsReportsService } from 'src/app/core/services/reports/cod/cod-reports.service';
import { mockCODOutForDeliveryReport } from 'src/app/core/services/reports/cod/cod-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { OutForDeliveryComponent } from './out-for-delivery.component';

describe('OutForDeliveryComponent', () => {
  let component: OutForDeliveryComponent;
  let fixture: ComponentFixture<OutForDeliveryComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<OutForDeliveryComponent>,
    ['close'],
  );
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const formInput = new FormGroup({
    date: new FormControl(new Date()),
    reportFormat: new FormControl(Options.CSV),
  });
  let codsReportsServiceSpy: jasmine.SpyObj<CodsReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [OutForDeliveryComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: CodsReportsService,
          useValue: jasmine.createSpyObj(CodsReportsService, [
            'getCODOutForDeliveryReport',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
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
            'getFormattedDate',
            'updateBannerType',
            'openExitModal',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OutForDeliveryComponent);
    component = fixture.componentInstance;
    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    codsReportsServiceSpy = TestBed.inject(
      CodsReportsService,
    ) as jasmine.SpyObj<CodsReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    codsReportsServiceSpy.getCODOutForDeliveryReport.and.returnValue(
      of({
        ...mockCODOutForDeliveryReport,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.outForDeliveryForm).toBeTruthy();
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.outForDeliveryForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.outForDeliveryForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.clickExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  xdescribe('getReport', () => {
    it('should submit the form and export CSV file', () => {
      component.outForDeliveryForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });

    it('should submit the form and export PDF file', fakeAsync(() => {
      component.outForDeliveryForm.get('reportFormat')?.setValue(Options.PDF);
      component.getReport();
      tick(0);
      expect(reportsUtilsSpy.exportPdfReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    }));

    it('should submit the form and show no data banner when API return empty data', () => {
      codsReportsServiceSpy.getCODOutForDeliveryReport.and.returnValue(
        of({
          response: {
            ...mockCODOutForDeliveryReport.response,
            CODOutForDelivery: [],
          },
        }),
      );
      component.outForDeliveryForm.get('reportFormat')?.setValue(Options.PDF);
      component.getReport();
      expect(
        codsReportsServiceSpy.getCODOutForDeliveryReport,
      ).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
