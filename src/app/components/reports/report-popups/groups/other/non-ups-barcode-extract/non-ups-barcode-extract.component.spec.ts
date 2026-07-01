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
import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import { mockNonBarCodeReport } from 'src/app/core/services/reports/other/other-reports.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { NonUpsBarcodeExtractComponent } from './non-ups-barcode-extract.component';

describe('NonUpsBarcodeExtractComponent', () => {
  let component: NonUpsBarcodeExtractComponent;
  let fixture: ComponentFixture<NonUpsBarcodeExtractComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    date: new FormControl(new Date()),
  });
  let otherReportsService: jasmine.SpyObj<OtherReportsService>;
  let userService: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [NonUpsBarcodeExtractComponent],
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
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
        {
          provide: OtherReportsService,
          useValue: jasmine.createSpyObj(OtherReportsService, [
            'getNonBarcodeReport',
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
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(NonUpsBarcodeExtractComponent);
    component = fixture.componentInstance;
    userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userService.getCurrentUser$.and.returnValue(of(MOCK_USER));
    otherReportsService = TestBed.inject(
      OtherReportsService,
    ) as jasmine.SpyObj<OtherReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    otherReportsService.getNonBarcodeReport.and.returnValue(
      of({
        response: mockNonBarCodeReport,
      }),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('should initialize form if no data is passed in to modal', () => {
      component.ngOnInit();
      expect(component.nonUpsBarcodeForm.get('date')?.value.getDay()).toEqual(
        new Date().getDay(),
      );
    });
    it('should correctly set min and max date values', () => {
      const currDate = new Date();
      component.minDate = new Date(0);
      component.maxDate = new Date(0);
      component.currDate = new Date(0);
      component.ngOnInit();
      expect(component.currDate).toEqual(currDate);
      expect(component.minDate.getDay()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() - 30,
        ).getDay(),
      );
      expect(component.maxDate.getDay()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() + 14,
        ).getDay(),
      );
    });
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  xdescribe('getReport', () => {
    it('should submit the form', () => {
      component.getReport();
      expect(otherReportsService.getNonBarcodeReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
