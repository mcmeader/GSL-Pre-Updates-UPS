import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { BehaviorSubject, of } from 'rxjs';
import { AddTestPackageModalComponent } from 'src/app/components/pdws/test-tracking-maintenance/add-test-package-modal/add-test-package-modal.component';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { MOCK_TEST_TRACKING_INFORMATION_RESPONSE } from '../../mock-api-return-values.constants';
import { WarningModalComponent } from '../../modal/warning-modal/warning-modal.component';
import { TestTrackingMaintenanceTableComponent } from './test-tracking-maintenance-table.component';
import { CONST } from './test-tracking-maintenance-table.constants';

const MOCK_TABLE_CONSTS =
  MOCK_TEST_TRACKING_INFORMATION_RESPONSE.response.trackingList;
describe('TestTrackingMaintenanceTableComponent', () => {
  let component: TestTrackingMaintenanceTableComponent;
  let fixture: ComponentFixture<TestTrackingMaintenanceTableComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TestTrackingMaintenanceTableComponent],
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
            testPackage$: new BehaviorSubject({
              ...MOCK_TABLE_CONSTS[0],
              testPackage: '123456789',
            }),
          },
        },

        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TestTrackingMaintenanceTableComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('testTrackingTableData', MOCK_TABLE_CONSTS);

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('onEdit', () => {
    it('should edit selected row', () => {
      component.onEdit(0);
      expect(component.editableRecordIndex).toBe(0);
    });
  });
  describe('saveChanges', () => {
    it('should save changes when add button click', () => {
      matDialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.saveChanges();
      expect(component.editableRecordIndex).toBeNull();
    });
  });

  describe('removeTestPackage', () => {
    it('should open remove test package modal with correct options', () => {
      fixture.componentRef.setInput('deletedRecordIndex', 0);
      matDialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      const formGroup = component.getFormGroup(MOCK_TABLE_CONSTS[0]);
      component.removeTestPackage(formGroup, 0);
      expect(matDialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        disableClose: true,
        autoFocus: false,
        width: '24.375rem',
        minHeight: '15.2rem',
        data: {
          header: CONST.REMOVE,
          body: CONST.REMOVE_MESSAGE,
          confirmButtonText: CONST.YES,
          rejectButtonText: CONST.NO,
          extraText: '2222222222',
        },
      });
    });
  });

  describe('addTestPackage', () => {
    it('should open add test package modal', () => {
      matDialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            testPackage: {
              ...MOCK_TABLE_CONSTS[0],
              trackingNumber: '987654321',
            },
          }),
      } as MatDialogRef<typeof component>);
      component.addTestPackage();
      expect(matDialogSpy.open).toHaveBeenCalledWith(
        AddTestPackageModalComponent,
        {
          width: '19.63rem',
          disableClose: true,
          autoFocus: false,
        },
      );
    });
  });

  describe('cancelEdit', () => {
    it('should open cancel edit modal with correct options', () => {
      matDialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.cancelEdit(1);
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
