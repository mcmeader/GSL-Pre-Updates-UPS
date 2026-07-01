import { DatePipe } from '@angular/common';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { MOCK_USER } from 'src/app/components/shared/mock-api-return-values.constants';

import { GroupCodExtractRequest } from 'src/app/core/models/reports/group-cod-extract.model';
import { CodsReportsService } from 'src/app/core/services/reports/cod/cod-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { GroupCodExtractComponent } from './group-cod-extract.component';
import { MOCK_GROUP_COD_EXTRACT } from './group-cod-extract.constants';

describe('GroupCodExtractComponent', () => {
  let component: GroupCodExtractComponent;
  let fixture: ComponentFixture<GroupCodExtractComponent>;
  const mockDialogRef = jasmine.createSpyObj(
    MatDialogRef<GroupCodExtractComponent>,
    ['close'],
  );
  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const formInput = new FormGroup({
    date: new FormControl(new Date()),
  });
  let codsReportsServiceSpy: jasmine.SpyObj<CodsReportsService>;
  let reportsUtilsSpy: jasmine.SpyObj<ReportsUtils>;
  let datePipeSpy: jasmine.SpyObj<DatePipe>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let userSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupCodExtractComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DatePipe,
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: CodsReportsService,
          useValue: jasmine.createSpyObj(CodsReportsService, [
            'getGroupCODExtractReport',
          ]),
        },
        {
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, [
            'exportCSVReport',
            'exportEmptyCSVFile',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'openExitModal',
          ]),
        },
        FormBuilder,
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupCodExtractComponent);
    component = fixture.componentInstance;

    codsReportsServiceSpy = TestBed.inject(
      CodsReportsService,
    ) as jasmine.SpyObj<CodsReportsService>;

    codsReportsServiceSpy.getGroupCODExtractReport.and.returnValue(
      of({
        response: {
          ...MOCK_GROUP_COD_EXTRACT,
        },
      }),
    );

    userSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

    reportsUtilsSpy = TestBed.inject(
      ReportsUtils,
    ) as jasmine.SpyObj<ReportsUtils>;

    component.extractForm = new FormGroup({
      date: new FormControl(['11-14-2023']),
    });

    datePipeSpy = TestBed.inject(DatePipe) as jasmine.SpyObj<DatePipe>;

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.extractForm).toBeTruthy();
  });

  xdescribe('getReport', () => {
    it('should submit the form and download a csv', () => {
      const request: GroupCodExtractRequest = {
        groupcode: 'TEST',
        turnedindate: '11-14-2023',
      };
      component.getReport();
      expect(
        codsReportsServiceSpy.getGroupCODExtractReport,
      ).toHaveBeenCalledWith(request);

      expect(reportsUtilsSpy.exportCSVReport).toHaveBeenCalled();
    });

    it('should submit the form and show error banner if response has no data', () => {
      const request: GroupCodExtractRequest = {
        groupcode: 'TEST',
        turnedindate: '11-14-2023',
      };

      codsReportsServiceSpy.getGroupCODExtractReport.and.returnValue(
        of({
          response: {
            ...{ instance: [] },
          },
        }),
      );
      component.getReport();
      expect(
        codsReportsServiceSpy.getGroupCODExtractReport,
      ).toHaveBeenCalledWith(request);

      expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.NO_DATA_AVAILABLE,
      );
    });

    it('should format date when a valid date is given', () => {
      spyOn(component.datePipe, 'transform');
      component.getReport();
      expect(datePipeSpy.transform).toHaveBeenCalledWith(
        component.extractForm.get('date')?.value,
        'MM-dd-YYYY',
      );
    });
  });

  describe('clickExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.extractForm.markAllAsDirty();
      component.clickExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(true);
    });
  });
});
