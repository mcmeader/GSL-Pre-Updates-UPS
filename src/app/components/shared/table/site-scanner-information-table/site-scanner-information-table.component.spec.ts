import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BehaviorSubject, of } from 'rxjs';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { WarningModalComponent } from '../../modal/warning-modal/warning-modal.component';
import { SiteScannerInformationTableComponent } from './site-scanner-information-table.component';
import {
  CONST,
  SITE_SCANNER_MOCK_DATA,
} from './site-scanner-information-table.constants';

describe('SiteScannerInformationTableComponent', () => {
  let component: SiteScannerInformationTableComponent;
  let fixture: ComponentFixture<SiteScannerInformationTableComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SiteScannerInformationTableComponent],
      providers: [
        {
          provides: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'clearAllFilters',
            'exportExcel',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          useValue: {
            scannerMaintenance$: new BehaviorSubject({
              scannerMaintenance: SITE_SCANNER_MOCK_DATA[0],
            }),
          },
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SiteScannerInformationTableComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onSiteEdit', () => {
    it('should edit selected row', () => {
      component.onSiteEdit(SITE_SCANNER_MOCK_DATA[0], 0);
      expect(component.siteEditableRecordIndex).toBe(0);
    });
  });
  describe('saveChanges', () => {
    it('should save changes when add button click', () => {
      matDialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.saveChanges();
      expect(component.siteEditableRecordIndex).toBeNull();
    });
  });
  describe('removeSite', () => {
    it('should open add test package modal with correct options', () => {
      matDialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      const formGroup = component.getSiteFormGroup(SITE_SCANNER_MOCK_DATA[0]);
      component.removeSite(formGroup, 0);
      expect(matDialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        disableClose: true,
        width: '24.375rem',
        minHeight: '15.2rem',
        autoFocus: false,
        data: {
          header: CONST.REMOVE,
          body: CONST.REMOVE_MESSAGE,
          confirmButtonText: CONST.YES,
          rejectButtonText: CONST.NO,
          extraText: 1501341233,
        },
      });
    });
  });

  describe('cancelEdit', () => {
    it('should open add test package modal with correct options', () => {
      matDialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.cancelSiteEdit(0);
      expect(matDialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: {
          header: CONST.CANCEL_MODAL.HEADER,
          body: CONST.CANCEL_MODAL.BODY,
          confirmButtonText: CONST.CANCEL_MODAL.CONFIRM_BUTTON,
          rejectButtonText: CONST.CANCEL_MODAL.REJECT_BUTTON,
        },
      });
    });
  });
});
