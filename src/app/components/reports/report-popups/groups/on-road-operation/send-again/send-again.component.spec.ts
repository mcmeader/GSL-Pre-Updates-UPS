import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { MOCK_ROUTES } from 'src/app/components/reports/reports.constants';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';
import { OnRoadOperationsService } from 'src/app/core/services/reports/on-road-operations/on-road-operations.service';
import {
  mockSendAgain,
  mockSendAgainRoutes,
} from 'src/app/core/services/reports/on-road-operations/on-road-operations.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { Options } from '../../../shared/report-format/report-format.constants';
import { SendAgainComponent } from './send-again.component';

describe('SendAgainComponent', () => {
  let component: SendAgainComponent;
  let fixture: ComponentFixture<SendAgainComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    route: new FormControl(MOCK_ROUTES[0]),
    reportFormat: new FormControl(Options.CSV),
  });
  let onRoadServiceSpy: jasmine.SpyObj<OnRoadOperationsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SendAgainComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        FormBuilder,
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: dialogData },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: OnRoadOperationsService,
          useValue: jasmine.createSpyObj(OnRoadOperationsService, [
            'getSendAgainRoutes',
            'getSendAgainReport',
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
    fixture = TestBed.createComponent(SendAgainComponent);
    component = fixture.componentInstance;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    onRoadServiceSpy = TestBed.inject(
      OnRoadOperationsService,
    ) as jasmine.SpyObj<OnRoadOperationsService>;
    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    onRoadServiceSpy.getSendAgainRoutes.and.returnValue(
      of({
        response: {
          sendAgainRoutes: mockSendAgainRoutes,
        },
      }),
    );
    onRoadServiceSpy.getSendAgainReport.and.returnValue(
      of({
        response: {
          ...mockSendAgain,
        },
      }),
    );

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.sendAgainForm).toBeTruthy();
  });

  describe('radioChange', () => {
    it('should update the radio button', () => {
      component.sendAgainForm.get('reportFormat')?.setValue(Options.CSV);
      component.radioChange(Options.PDF);
      expect(component.sendAgainForm.get('reportFormat')?.value).toBe(
        Options.PDF,
      );
    });
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getReport', () => {
    it('should get Report and close this modal', () => {
      component.sendAgainForm.get('reportFormat')?.setValue(Options.CSV);
      component.getReport();
      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
