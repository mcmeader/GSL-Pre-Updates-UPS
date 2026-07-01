import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';

import { UserRoles } from 'src/app/core/enums';
import { UserAdmin } from 'src/app/core/models/admin';
import { Language } from 'src/app/core/models/languages.model';
import {
  HandoverReferenceNums,
  HandoverScan,
} from 'src/app/core/models/reports/exceptions-reports.model';
import { ExceptionsReportsService } from 'src/app/core/services/reports/exceptions/exceptions-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { HandoverScanReportComponent } from './handover-scan-report.component';

const mockHandoverScan: HandoverScan[] = [
  {
    trackingNumber: '1Z1271220312349189',
    referenceNumber: 'TEST123',
    routeId: '001',
    scanTime: new Date('20/11/2023 15:26'),
  },
];

const mockHandoverScanRef: HandoverReferenceNums[] = [
  {
    referenceNumber: 'TEST123',
  },
];

const mockUser: UserAdmin = {
  loginId: 'TEST1TEST',
  familyName: 'TEST',
  givenName: 'TEST',
  defaultLanguage: Language.ENGLISH,
  roleName: UserRoles.ADMIN,
  email: 'test@ups.com',
  enabled: true,
  location: 'TEST',
  locationGroup: 'TEST',
  userType: 'H',
};

describe('HandoverScanReportComponent', () => {
  let component: HandoverScanReportComponent;
  let fixture: ComponentFixture<HandoverScanReportComponent>;
  let mockDialogRef: jasmine.SpyObj<MatDialogRef<typeof component>>;
  let mockExceptionsService: jasmine.SpyObj<ExceptionsReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let mockCommonUtils: jasmine.SpyObj<CommonUtils>;

  const input = new FormGroup({
    date: new FormControl(new Date()),
    refNums: new FormControl([]),
  });

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HandoverScanReportComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        {
          provide: MAT_DIALOG_DATA,
          useValue: input,
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: ExceptionsReportsService,
          useValue: jasmine.createSpyObj(ExceptionsReportsService, [
            'getHandoverReferenceNumbers',
            'getHandoverReports',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'getFormattedDate',
            'updateBannerType',
            'openExitModal',
          ]),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(HandoverScanReportComponent);
    component = fixture.componentInstance;
    mockDialogRef = TestBed.inject(MatDialogRef) as jasmine.SpyObj<
      MatDialogRef<typeof component>
    >;
    mockCommonUtils = TestBed.inject(
      CommonUtils,
    ) as jasmine.SpyObj<CommonUtils>;
    mockCommonUtils.getFormattedDate.and.returnValue('2023-11-20');
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(mockUser));
    mockExceptionsService = TestBed.inject(
      ExceptionsReportsService,
    ) as jasmine.SpyObj<ExceptionsReportsService>;
    mockExceptionsService.getHandoverReferenceNumbers.and.returnValue(
      of({
        response: {
          handoverScanRefNumbers: mockHandoverScanRef,
        },
      }),
    );
    mockExceptionsService.getHandoverReports.and.returnValue(
      of({
        response: {
          handoverScan: mockHandoverScan,
        },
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
      const dateValue = (
        component.handoverScanReportForm.get('date')?.value as Date
      ).getDay();
      expect(dateValue).toEqual(new Date().getDay());
      expect(component.handoverScanReportForm.get('refNums')?.value).toEqual(
        'All',
      );
    });

    xit('should correctly set min and max date values', () => {
      const currDate = new Date();
      component.minDate = new Date();
      component.maxDate = new Date();
      component.currDate = new Date();
      component.ngOnInit();
      expect(component.currDate.getDate()).toEqual(new Date().getDate());
      expect(component.minDate.getDate()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() - 30,
        ).getDate(),
      );
      expect(component.maxDate.getDate()).toEqual(
        new Date(
          currDate.getFullYear(),
          currDate.getMonth(),
          currDate.getDate() + 14,
        ).getDate(),
      );
    });
  });

  describe('onExit', () => {
    it('should close this modal and open the exit modal', () => {
      component.onExit();
      expect(mockCommonUtils.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('onAccept', () => {
    it('should remove call get handover reports and ', () => {
      component.onAccept();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });

  describe('getReferenceNumbers', () => {
    it('should update the list of refNums when date value is changed', () => {});
  });

  describe('onDateChanges', () => {
    it('should subscribe on date changes', () => {
      component.onDateChanges();
    });
  });
});
