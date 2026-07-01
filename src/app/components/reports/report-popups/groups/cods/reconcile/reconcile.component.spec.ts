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
import { CodsReportsService } from 'src/app/core/services/reports/cod/cod-reports.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ReconcileComponent } from './reconcile.component';
import {
  MOCK_COD_RECONCILE,
  MOCK_COD_RECONCILE_ROUTES,
} from './reconcile.constants';

describe('ReconcileComponent', () => {
  let component: ReconcileComponent;
  let fixture: ComponentFixture<ReconcileComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef<ReconcileComponent>, [
    'close',
  ]);

  const mockDialog: MatDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const formInput = new FormGroup({
    routes: new FormControl(''),
  });
  let codsReportsServiceSpy: jasmine.SpyObj<CodsReportsService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ReconcileComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        { provide: MatDialogRef, useValue: mockDialogRef },
        { provide: MAT_DIALOG_DATA, useValue: formInput },
        {
          provide: MatDialog,
          useValue: mockDialog,
        },
        FormBuilder,
        {
          provide: CodsReportsService,
          useValue: jasmine.createSpyObj(CodsReportsService, [
            'getReconcileRoutes',
            'getCODReconcile',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateBannerType',
            'openExitModal',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ReconcileComponent);
    component = fixture.componentInstance;
    codsReportsServiceSpy = TestBed.inject(
      CodsReportsService,
    ) as jasmine.SpyObj<CodsReportsService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    codsReportsServiceSpy.getReconcileRoutes.and.returnValue(
      of({
        ...MOCK_COD_RECONCILE_ROUTES,
      }),
    );

    codsReportsServiceSpy.getCODReconcile.and.returnValue(
      of({
        ...MOCK_COD_RECONCILE,
      }),
    );
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should init form', () => {
    component.ngOnInit();
    expect(component.reconcileForm).toBeTruthy();
  });

  describe('onAccept', () => {
    it('should submit the form', () => {
      component.getReport();
    });
  });

  describe('onExit', () => {
    it('should show a prompt on attempt to exit', () => {
      component.onExit();
      expect(commonUtilSpy.openExitModal).toHaveBeenCalledWith(false);
    });
  });
});
