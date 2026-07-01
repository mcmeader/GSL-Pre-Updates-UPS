import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { FormBuilder, FormControl, FormGroup } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_USER,
  mockUldExtractReport,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { PositionBasedReportsService } from 'src/app/core/services/reports/position-based/position-based-reports.service';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { UldExtractComponent } from './uld-extract.component';

import { UserService } from 'src/app/core/services/admin/user/user.service';

describe('UldExtractComponent', () => {
  let component: UldExtractComponent;
  let fixture: ComponentFixture<UldExtractComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    sortDate: new FormControl(new Date()),
    equipmentNumber: new FormControl([]),
  });
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let positionBasedReportsService: jasmine.SpyObj<PositionBasedReportsService>;
  let serviceProviderSpy: jasmine.SpyObj<RuntimeServiceProvider>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [UldExtractComponent],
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
          provide: ReportsUtils,
          useValue: jasmine.createSpyObj(ReportsUtils, ['exportCSVReport']),
        },
        {
          provide: PositionBasedReportsService,
          useValue: jasmine.createSpyObj(PositionBasedReportsService, [
            'getEquipmentNumber',
            'getUldExtractReport',
          ]),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(UldExtractComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as jasmine.SpyObj<RuntimeServiceProvider>;
    serviceProviderSpy.getService.and.returnValue(of(userServiceSpy));
    positionBasedReportsService = TestBed.inject(
      PositionBasedReportsService,
    ) as jasmine.SpyObj<PositionBasedReportsService>;
    positionBasedReportsService.getEquipmentNumber.and.returnValue(
      of({
        response: {
          nums: ['123'],
        },
        status: 'ok',
        code: 200,
      }),
    );
    positionBasedReportsService.getUldExtractReport.and.returnValue(
      of({
        response: {
          report: mockUldExtractReport,
        },
        status: 'ok',
        code: 200,
      }),
    );
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.uldExtractForm).toBeTruthy();
  });

  describe('onExit', () => {
    it('should close this modal and open the close window', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
      } as MatDialogRef<typeof component>);
      component.onExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
      expect(mockDialog.open).toHaveBeenCalledOnceWith(WarningModalComponent, {
        disableClose: true,
        autoFocus: false,
        width: '24.375rem',
        minHeight: '15.2rem',
        data: {
          header: CLOSE_MODAL.HEADER,
          body: CLOSE_MODAL.BODY,
          confirmButtonText: CLOSE_MODAL.CONFIRM_BUTTON,
          rejectButtonText: CLOSE_MODAL.REJECT_BUTTON,
        },
      });
    });
    it('should reOpen Popup when button click rejected', fakeAsync(() => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.REJECT }),
      } as MatDialogRef<typeof component>);
      tick(0);
      component.onExit();
      expect(mockDialog.open).toHaveBeenCalledWith(UldExtractComponent, {
        width: '25rem',
        disableClose: true,
        autoFocus: false,
        data: component.uldExtractForm,
      });
    }));
  });

  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      component.getReport();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
