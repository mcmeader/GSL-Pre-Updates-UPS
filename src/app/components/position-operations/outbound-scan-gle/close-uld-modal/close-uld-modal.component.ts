import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import {
  FormBuilder,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { SORTS_TYPES } from '@common-models/common.model';
import { IonButton, IonCol, IonRow } from '@ionic/angular/standalone';
import type { OutboundScan } from '@models/position-operations/outbound-gle.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import type { WarningModalInput } from '@shared/modal/generic/warning-modal/warning-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { CONST, ULD_FORM_Ids } from '../outbound-scan-gle.constant';

@Component({
  selector: 'app-close-uld-modal',
  templateUrl: './close-uld-modal.component.html',
  styleUrls: ['./close-uld-modal.component.scss'],
  imports: [
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCol,
    IonRow,
    ModalFrameComponent,
    ReactiveFormsModule,
  ],
})
export class CloseUldModalComponent implements OnInit {
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly fb = inject(FormBuilder);
  data = inject<{
    rowData: OutboundScan;
    index: number;
    percentage: number;
  }>(MAT_DIALOG_DATA);
  dialogRef = inject<MatDialogRef<CloseUldModalComponent>>(MatDialogRef);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONST = {
    ...CONST.ULD_MODAL,
    ...CONST.TRANSFER_ULD_MODAL,
    ...CONST.CLOSE_ULD,
    ...CONST,
  };
  readonly IDS = ULD_FORM_Ids;

  closeUldForm!: FormGroup;
  warningDialogvalue: WarningModalInput = {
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

  getFormatedDate(date: Date): any {
    const formatedDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .split('T')[0];
    return formatedDate;
  }

  getSort(sort: SORTS_TYPES | string): string {
    switch (sort) {
      case SORTS_TYPES.SUNRISE:
        return 'S';
      case SORTS_TYPES.MORNING:
        return 'M';
      case SORTS_TYPES.DAY:
        return 'D';
      case SORTS_TYPES.TWILIGHT:
        return 'T';
      case SORTS_TYPES.NIGHT:
        return 'N';
      case SORTS_TYPES.PRELOAD:
        return 'P';
      case SORTS_TYPES.LOCAL:
        return 'L';
      case SORTS_TYPES.AFTERNOON:
        return 'A';
      default:
        return '';
    }
  }

  initForm(): void {
    const rowData = this.data?.rowData ?? ({} as OutboundScan);

    let formatedDate: string | null = null;
    if (rowData?.createSortDate) {
      const parsedDate = new Date(rowData.createSortDate);
      if (!isNaN(parsedDate.getTime())) {
        formatedDate = this.getFormatedDate(parsedDate);
      }
    }

    const sort = this.getSort(rowData?.sort) || rowData?.sort;
    this.closeUldForm = this.fb.group({
      [ULD_FORM_Ids.SORT_DATE]: [{ value: formatedDate, disabled: true }],
      [ULD_FORM_Ids.SORT]: [{ value: sort, disabled: true }],
      [ULD_FORM_Ids.LOAD]: [{ value: rowData?.loadName, disabled: true }],
      [ULD_FORM_Ids.EQUIPMENT_NUMBER]: [
        { value: rowData?.equipmentNumber, disabled: true },
      ],
      [ULD_FORM_Ids.PERCENTAGE]: [this.data?.percentage, [Validators.required]],
    });
  }

  onClose(): void {
    this.commonPopupUtils.openExitModal(this.closeUldForm.dirty);
  }

  submit(): void {
    const percentage = this.closeUldForm.get('percentage')?.value;
    this.dialogRef.close({ delete: true, percentage, index: this.data.index });
  }
}
