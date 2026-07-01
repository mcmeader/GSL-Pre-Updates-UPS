import { Component, inject, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import { OutboundGLEService } from '@services/position-operations/outbound-gle/outbound-gle.service';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { WarningModalInput } from '@shared/modal/generic/warning-modal/warning-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { DataUtils } from '@utils/data/data.utils';
import { CONST, Ids, TYPE_OPTIONS } from '../outbound-scan-gle.constant';

@Component({
  selector: 'app-transfer-uld-modal',
  templateUrl: './transfer-uld-modal.component.html',
  styleUrls: ['./transfer-uld-modal.component.scss'],
  imports: [
    FormSelectComponent,
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class TransferUldModalComponent implements OnInit {
  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef =
    inject<MatDialogRef<TransferUldModalComponent>>(MatDialogRef);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly fb = inject(FormBuilder);
  private dataUtils = inject(DataUtils);
  private dialog = inject(MatDialog);
  private outboundService = inject(OutboundGLEService);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST.TRANSFER_ULD_MODAL,
    ...CONST,
  };
  readonly IDS = Ids;
  readonly SPECIAL_CHARS = SpecialCharacters;
  readonly TYPE_OPTIONS = TYPE_OPTIONS;

  transferUldForm!: FormGroup;
  warningDialogData: WarningModalInput = {
    header: this.CONST.MODAL.HEADER,
    body: `${this.CONST.MODAL.LINE1} <br/> ${this.CONST.MODAL.LINE2}`,
    confirmButtonText: this.CONST.MODAL.CONFIRM_BUTTON,
    rejectButtonText: this.CONST.MODAL.REJECT_BUTTON,
  };

  ngOnInit(): void {
    this.initForm();
  }

  cancel(): void {
    this.commonPopupUtils
      .openWarningModal({
        header: this.CONST.CANCEL_MODAL.HEADER,
        body: this.CONST.CANCEL_MODAL.BODY,
        confirmButtonText: this.CONST.CANCEL_MODAL.CONFIRM_BUTTON,
        rejectButtonText: this.CONST.CANCEL_MODAL.REJECT_BUTTON,
        extraClass: 'large-confirm-btn',
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.dialogRef.close();
        }
      });
  }

  initForm(): void {
    this.transferUldForm = this.fb.group({
      [Ids.EQUIPMENT_NUMBER]: ['', Validators.compose([Validators.required])],
      [Ids.EQUIPMENT_TYPE]: [null, Validators.compose([Validators.required])],
    });
  }

  onClose(): void {
    this.dialogRef.close(this.transferUldForm.value);
    this.reOpenTransferULDPopup();
  }

  reOpenTransferULDPopup(): void {
    this.dialog
      .open(TransferUldModalComponent, {
        width: '34.25rem',
        disableClose: true,
        data: this.transferUldForm.value,
      })
      ?.afterClosed()
      .subscribe((resp) => {
        if (resp && resp?.transfer) {
          this.dataUtils.transferUld$.next(resp);
        }
      });
  }

  transfer(): void {
    const formData = this.transferUldForm.value;
    this.outboundService
      .postTransferULOs({
        toUld: {
          type: formData[this.IDS.EQUIPMENT_TYPE],
          number: formData[this.IDS.EQUIPMENT_NUMBER],
        },
        ulo: this.data.ulo.rawUlo,
      })
      .subscribe((res) => {
        this.dialogRef.close({ transfer: this.transferUldForm.value, res });
      });
  }
}
