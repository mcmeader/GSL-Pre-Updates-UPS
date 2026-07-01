import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { of } from 'rxjs';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { TransferUldModalComponent } from './transfer-uld-modal.component';
import { OutboundGLEService } from 'src/app/core/services/position-operations/outbound-gle/outbound-gle.service';

describe('TransferUldModalComponent', () => {
  let component: TransferUldModalComponent;
  let fixture: ComponentFixture<TransferUldModalComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let outboundGLEService: jasmine.SpyObj<OutboundGLEService>;
  const postTransferULOs = {
    response: {},
    status: 'ok',
    code: 200,
  };
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TransferUldModalComponent],
      imports: [],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            ulo: {
              equipmentNumber: 'Test12345',
              equipmentType: 'F',
            },
          },
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: OutboundGLEService,
          useValue: jasmine.createSpyObj(OutboundGLEService, [
            'postTransferULOs',
          ]),
        },
        FormBuilder,
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(TransferUldModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    outboundGLEService = TestBed.inject(
      OutboundGLEService,
    ) as jasmine.SpyObj<OutboundGLEService>;

    outboundGLEService.postTransferULOs.and.returnValue(of(postTransferULOs));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('transfer', () => {
    it('should execute transfer method when button is click', () => {
      const spyOnDialogRef = spyOn(component.dialogRef, 'close');
      component.transfer();
      expect(spyOnDialogRef).toHaveBeenCalledWith({
        transfer: component.transferUldForm.value,
        res: postTransferULOs,
      });
    });
  });

  describe('onClose', () => {
    it('should call onClose method and reopen popup if reject button click', () => {
      const spyOnDialogRef = spyOn(component.dialogRef, 'close');
      const spyOnReOpenTransferULDPopup = spyOn(
        component,
        'reOpenTransferULDPopup',
      );

      component.onClose('reject');
      expect(spyOnDialogRef).toHaveBeenCalledWith(
        component.transferUldForm.value,
      );
      expect(spyOnReOpenTransferULDPopup).toHaveBeenCalled();
    });
  });

  describe('reOpenTransferULDPopup', () => {
    it('should open Transfer Uld modal with correct options', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () =>
          of({
            transfer: {
              equipmentNumber: 'test1',
              equipmentType: 'Container - C',
            },
          }),
      } as MatDialogRef<typeof component>);

      component.reOpenTransferULDPopup();
      expect(dialogSpy.open).toHaveBeenCalledWith(TransferUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        data: component.transferUldForm.value,
      });
    });
  });
  describe('cancel', () => {
    it('should open warning modal with correct data', () => {
      dialogSpy.open.and.returnValue({
        afterClosed: () => of({ button: 'accept' }),
      } as MatDialogRef<typeof component>);
      component.cancel();

      expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: {
          header: component.CONST.CANCEL_MODAL.HEADER,
          body: component.CONST.CANCEL_MODAL.BODY,
          confirmButtonText: component.CONST.CANCEL_MODAL.CONFIRM_BUTTON,
          rejectButtonText: component.CONST.CANCEL_MODAL.REJECT_BUTTON,
          extraClass: 'large-confirm-btn',
        },
      });
    });
  });
});
