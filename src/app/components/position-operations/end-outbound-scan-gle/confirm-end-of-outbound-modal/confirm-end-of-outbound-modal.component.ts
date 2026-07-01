import { formatDate } from '@angular/common';
import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { IonButton, IonRow } from '@ionic/angular/standalone';
import type { Movements } from '@models/position-operations/end-outbound-scan-gle';
import { EndOutboundScanGleService } from '@services/position-operations/end-outbound-scan-gle/end-outbound-scan-gle.service';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { DataUtils } from '@utils/data/data.utils';
import { finalize, map, take } from 'rxjs';
import { CONST } from '../end-outbound-scan-gle.constant';
import { EndScanSuccessfulModalComponent } from '../end-scan-successful-modal/end-scan-successful-modal.component';

@Component({
  selector: 'app-confirm-end-of-outbound-modal',
  templateUrl: './confirm-end-of-outbound-modal.component.html',
  styleUrls: ['./confirm-end-of-outbound-modal.component.scss'],
  imports: [ModalFrameComponent, IonRow, IonButton],
})
export class ConfirmEndOfOutboundModalComponent {
  readonly data = inject(MAT_DIALOG_DATA);
  readonly dialogRef =
    inject<MatDialogRef<ConfirmEndOfOutboundModalComponent>>(MatDialogRef);
  private readonly _dataUtils = inject(DataUtils);
  private readonly _endOutboundScanGleService = inject(
    EndOutboundScanGleService,
  );
  private readonly dialog = inject(MatDialog);

  readonly CONST = {
    ...CONST.CONFIRM_END_SCAN_MODAL,
  };

  endOutboundScan(): void {
    const { index, ...movementData } = this.data;
    const movementRequest = {
      ...movementData,
      departDate: formatDate(movementData.departDate, 'yyyy-MM-dd', 'en-US'),
      sortDate: formatDate(movementData.sortDate || '', 'yyyy-MM-dd', 'en-US'),
    } as unknown as Movements;
    this._endOutboundScanGleService
      .closeMovement(movementRequest)
      .pipe(
        take(1),
        map((closeMovementsResponseResponse) => {
          const message = closeMovementsResponseResponse?.response;
          this._dataUtils.endOutboundScan$.next(this.data);
          this.dialog.open(EndScanSuccessfulModalComponent, {
            width: '24.38rem',
            disableClose: true,
            autoFocus: false,
            data: { ...movementData, index, message },
          });
        }),
        finalize(() => {
          this.dialogRef.close();
        }),
      )
      .subscribe();
  }
}
