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
import { mockExceptionScans } from 'src/app/components/shared/mock-api-return-values.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { SortCodeService } from 'src/app/core/services/common/sort-code/sort-code.service';
import { OtherReportsService } from 'src/app/core/services/reports/other/other-reports.service';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { ExceptionsScansComponent } from './exceptions-scans.component';
describe('ExceptionsScansComponent', () => {
  let component: ExceptionsScansComponent;
  let fixture: ComponentFixture<ExceptionsScansComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    sortDate: new FormControl(new Date()),
    sortCode: new FormControl(sortCodeAllOption.value),
  });
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let otherReportsService: jasmine.SpyObj<OtherReportsService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExceptionsScansComponent],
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
          provide: OtherReportsService,
          useValue: jasmine.createSpyObj(OtherReportsService, [
            'getExceptionScansReport',
          ]),
        },
        {
          provide: SortCodeService,
          useValue: jasmine.createSpyObj(SortCodeService, ['sortCodeOption']),
        },
      ],
    }).compileComponents();
    fixture = TestBed.createComponent(ExceptionsScansComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    otherReportsService = TestBed.inject(
      OtherReportsService,
    ) as jasmine.SpyObj<OtherReportsService>;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.exceptionsScanForm).toBeTruthy();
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
      expect(mockDialog.open).toHaveBeenCalledWith(ExceptionsScansComponent, {
        width: '25rem',
        disableClose: true,
        autoFocus: false,
        data: component.exceptionsScanForm,
      });
    }));
  });
  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      otherReportsService.getExceptionScansReport.and.returnValue(
        of({
          response: {
            exceptionScans: mockExceptionScans,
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
