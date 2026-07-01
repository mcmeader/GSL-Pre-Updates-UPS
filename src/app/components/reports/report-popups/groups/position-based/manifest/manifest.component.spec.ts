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
import { mockManifest } from 'src/app/components/shared/mock-api-return-values.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { PositionBasedReportsService } from 'src/app/core/services/reports/position-based/position-based-reports.service';
import { ReportsUtils } from 'src/app/core/utils/reports/reports.utils';
import { BUTTON_CLICK } from '../../../../../shared/modal/exit-modal/exit-modal.constants';
import { CLOSE_MODAL } from '../../report-popups.constants';
import { ManifestComponent } from './manifest.component';

describe('ManifestComponent', () => {
  let component: ManifestComponent;
  let fixture: ComponentFixture<ManifestComponent>;
  const mockDialogRef = jasmine.createSpyObj(MatDialogRef, ['close']);
  const mockDialog = jasmine.createSpyObj(MatDialog, ['open']);
  const dialogData = new FormGroup({
    sortDate: new FormControl(new Date()),
  });
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let positionBasedReportsService: jasmine.SpyObj<PositionBasedReportsService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ManifestComponent],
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
            'getManifestReport',
          ]),
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ManifestComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    positionBasedReportsService = TestBed.inject(
      PositionBasedReportsService,
    ) as jasmine.SpyObj<PositionBasedReportsService>;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init form', () => {
    component.input = null;
    component.ngOnInit();
    expect(component.manifestForm).toBeTruthy();
  });
  describe('onExit', () => {
    it('should close this modal and open the close window', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
      } as MatDialogRef<typeof component>);
      component.onExit();
      expect(mockDialogRef.close).toHaveBeenCalled();
      expect(mockDialog.open).toHaveBeenCalledOnceWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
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
      expect(mockDialog.open).toHaveBeenCalledWith(ManifestComponent, {
        width: '25rem',
        disableClose: true,
        autoFocus: false,
        data: component.manifestForm,
      });
    }));
  });
  describe('getReport', () => {
    it('should get Report and close modal ', () => {
      positionBasedReportsService.getManifestReport.and.returnValue(
        of({
          response: {
            manifest: mockManifest,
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
