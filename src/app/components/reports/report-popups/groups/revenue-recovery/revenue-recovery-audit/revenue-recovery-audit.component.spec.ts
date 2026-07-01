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
import { sortCodeAllOption } from 'src/app/components/reports/reports.constants';
import { mockRevenueRecoveryAudit } from 'src/app/components/shared/mock-api-return-values.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { RevenueRecoveryAuditReportsService } from 'src/app/core/services/reports/revenue-recovery-audit/revenue-recovery-audit-reports.service';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { RevenueRecoveryAuditComponent } from './revenue-recovery-audit.component';

describe('RevenueRecoveryAuditComponent', () => {
  let component: RevenueRecoveryAuditComponent;
  let fixture: ComponentFixture<RevenueRecoveryAuditComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    sortDate: new FormControl(new Date()),
    sortCode: new FormControl(sortCodeAllOption.value),
  });
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let revenueRecoveryAuditReportsService: jasmine.SpyObj<RevenueRecoveryAuditReportsService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [RevenueRecoveryAuditComponent],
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
          provide: RevenueRecoveryAuditReportsService,
          useValue: jasmine.createSpyObj(RevenueRecoveryAuditReportsService, [
            'getRevenueRecoveryAuditReport',
          ]),
        },
        {
          provide: SortCodeService,
          useValue: jasmine.createSpyObj(SortCodeService, ['sortCodeOption']),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RevenueRecoveryAuditComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    revenueRecoveryAuditReportsService = TestBed.inject(
      RevenueRecoveryAuditReportsService,
    ) as jasmine.SpyObj<RevenueRecoveryAuditReportsService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.revenueRecoveryAuditForm).toBeTruthy();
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
      expect(mockDialog.open).toHaveBeenCalledWith(
        RevenueRecoveryAuditComponent,
        {
          width: '25rem',
          disableClose: true,
          autoFocus: false,
          data: component.revenueRecoveryAuditForm,
        },
      );
    }));
  });
  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      revenueRecoveryAuditReportsService.getRevenueRecoveryAuditReport.and.returnValue(
        of({
          response: {
            revenueRecoveryAudit: mockRevenueRecoveryAudit,
          },
          status: 'ok',
          code: 200,
        }),
      );
      component.getReport();
      expect(mockDialogRef.close).toHaveBeenCalled();
    });
  });
});
