import { inject, Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ExitModalComponent } from '@shared/modal/generic/exit-modal/exit-modal.component';
import { WarningModalComponent } from '@shared/modal/generic/warning-modal/warning-modal.component';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';

@Injectable({
  providedIn: 'root',
})
export class CommonPopupUtils {
  private readonly dialog = inject(MatDialog);

  openExitModal(touched: boolean) {
    if (touched) {
      this.dialog.open(ExitModalComponent, {
        width: '20rem',
        height: '16rem',
        disableClose: true,
        autoFocus: false,
      });
    } else {
      this.dialog.closeAll();
    }
  }

  openWarningModal<T>(data: T) {
    return this.dialog.open(WarningModalComponent, {
      width: '24.375rem',
      minHeight: '16rem',
      disableClose: true,
      autoFocus: false,
      data: data,
    });
  }

  openPackageInterceptPopup(trackingNumber: string, isLocalIntercept = false) {
    return this.dialog.open(PackageInterceptConfirmationModalComponent, {
      width: '24.38rem',
      disableClose: true,
      data: {
        trackingNumber: trackingNumber,
        isLocalIntercept,
      },
    });
  }
}
