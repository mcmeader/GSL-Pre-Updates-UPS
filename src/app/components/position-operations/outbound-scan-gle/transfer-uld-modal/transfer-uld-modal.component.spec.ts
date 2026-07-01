import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormBuilder } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { OutboundGLEService } from '@services/position-operations/outbound-gle/outbound-gle.service';
import { WarningModalComponent } from '@shared/modal/shared/warning-modal/warning-modal.component';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { TransferUldModalComponent } from './transfer-uld-modal.component';

describe('TransferUldModalComponent', () => {
  let component: TransferUldModalComponent;
  let fixture: ComponentFixture<TransferUldModalComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dialogSpy: MockedObject<MatDialog>;
  let outboundGLEService: MockedObject<OutboundGLEService>;
  const postTransferULOs = {
    response: {},
    status: 'ok',
    code: 200,
  };
  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [TransferUldModalComponent],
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
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);
    outboundGLEService = TestBed.inject(
      OutboundGLEService,
    ) as MockedObject<OutboundGLEService>;

    outboundGLEService.postTransferULOs.mockReturnValue(of(postTransferULOs));
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('transfer', () => {
    it('should execute transfer method when button is click', () => {
      const spyOnDialogRef = vi.spyOn(component.dialogRef, 'close');
      component.transfer();
      expect(spyOnDialogRef).toHaveBeenCalledWith({
        transfer: component.transferUldForm.value,
        res: postTransferULOs,
      });
    });
  });

  describe('onClose', () => {
    it('should call onClose method and reopen popup if reject button click', () => {
      const spyOnDialogRef = vi.spyOn(component.dialogRef, 'close');
      const spyOnReOpenTransferULDPopup = vi.spyOn(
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
      dialogSpy.open.mockReturnValue({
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
      dialogSpy.open.mockReturnValue({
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
