import { ComponentType } from '@angular/cdk/overlay';
import { formatDate } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { FileUploadResponse } from '@models/position-operations/outbound-gle.model';
import {
  RevenueRecoveryRequest,
  SizeAuditItem,
} from '@models/revenue-recovery/revenue-recovery';
import {
  FileReturn,
  ParsedFileData,
} from '@shared/modal/file-upload/file-upload.constants';
import { ExitModalComponent } from '@shared/modal/generic/exit-modal/exit-modal.component';
import { WarningModalComponent } from '@shared/modal/generic/warning-modal/warning-modal.component';
import { Observable, forkJoin, take } from 'rxjs';
import { PackageInterceptConfirmationModalComponent } from 'src/app/components/revenue-recovery/package-intercept-confirmation-modal/package-intercept-confirmation-modal.component';
import { SizeAudit } from 'src/app/components/revenue-recovery/size-audit/size-audit.constants';

@Injectable({
  providedIn: 'root',
})
export class CommonPopupUtils {
  private readonly dialog = inject(MatDialog);

  openExitModal<T>(
    modal: ComponentType<unknown> | null,
    data: T,
    touched = false,
    minWidth = '25rem',
  ) {
    if (touched) {
      this.dialog.afterAllClosed.pipe(take(1)).subscribe(() => {
        this.dialog.open(ExitModalComponent, {
          width: '20rem',
          height: '14rem',
          disableClose: true,
          autoFocus: false,
          data: {
            modal: modal,
            data: data,
            minWidth,
          },
        });
      });
    }
    this.dialog.closeAll();
  }

  openWarningModal<T>(data: T) {
    return this.dialog.open(WarningModalComponent, {
      width: '24.375rem',
      minHeight: '15.2rem',
      disableClose: true,
      autoFocus: false,
      data: data,
    });
  }

  openPackageInterceptPopup(
    revenueRecoveryRequest: RevenueRecoveryRequest,
    formData: SizeAudit[],
    isLocalIntercept = false,
  ) {
    const sizeAudit = revenueRecoveryRequest.sizeAudit as SizeAuditItem;
    this.dialog
      .open(PackageInterceptConfirmationModalComponent, {
        minWidth: 390,
        disableClose: true,
        data: {
          trackingNumber: revenueRecoveryRequest.trackingNumber,
          isLocalIntercept,
        },
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp === 'yes') {
          this.getSizeAudit(revenueRecoveryRequest, formData);
        } else {
          this.form.reset({
            sortDate: this.commonUtils.getDateFromString(
              revenueRecoveryRequest.sortDate,
            ),
            sortCode: revenueRecoveryRequest.sortCode,
            lengthInput: sizeAudit.length,
            widthInput: sizeAudit.width,
            heightInput: sizeAudit.height,
          });
        }
      });
  }

  sizeAuditFileUpload(fileData: FileReturn) {
    this.isFileUpload = true;
    const intercepts: string[] = [];

    this.intercepts().forEach((val) =>
      fileData.returnData.flatMap((record) => {
        return record.forEach((record: ParsedFileData) => {
          if (val.trackingNumber === record.trackingNumber) {
            intercepts.push(val.trackingNumber);
          }
        });
      }),
    );

    if (intercepts.length === 0) {
      this.callFileUpload(fileData);
    } else {
      this.commonUtils
        .openPackageInterceptPopup(intercepts.toString())
        .afterClosed()
        .pipe(take(1))
        .subscribe(() => this.callFileUpload(fileData));
    }
  }

  private transformData(data: ParsedFileData[]): any[] {
    // Ensure at least 6 elements by adding empty strings for missing values
    return data.map((val) => ({
      trackingNumber: val.trackingNumber,
      length: val.length ?? '',
      width: val.width ?? '',
      height: val.height ?? '',
      unit: val.unit ?? '',
      uow: val.uow ?? '',
    }));
  }

  private callFileUpload(fileData: FileReturn) {
    const requests: RevenueRecoveryRequest[] = [];
    const vals$: Observable<FileUploadResponse>[] = fileData.returnData.map(
      (record) => {
        const revenueRecoveryRequest = {
          additionalHandling: [],
          sortDate: formatDate(this.form.value.sortDate, 'yyyy-MM-dd', 'en-US'),
          sortCode: this.form.value.sortCode,
          sizeAudit: this.transformData(record),
          intercept: false,
          localIntercept: false,
          weightAudit: null,
          wWEF: null,
        };

        requests.push(revenueRecoveryRequest);

        return this._revenueRecoveryService
          .revenueRecoveryFileUpload(revenueRecoveryRequest, 2)
          .pipe(take(1));
      },
    );

    forkJoin(vals$).subscribe((response) => {
      let fileResult = {
        received: 0,
        accepted: 0,
        rejected: 0,
        itemsNonProcessed: 0,
        message: [''],
        uniqueUploadId: '',
        fileName: fileData.fileName,
        fileSize: fileData.fileSize,
      };

      response.forEach((val) => {
        fileResult = {
          received: fileResult.received + val.response.itemsReceived,
          accepted: fileResult.accepted + val.response.itemsAccepted,
          rejected: fileResult.rejected + val.response.itemsRejected,
          itemsNonProcessed:
            fileResult.itemsNonProcessed + val.response.itemsNonProcessed,
          message: [...fileResult.message, ...val.response.resultMessages],
          uniqueUploadId: this.commonUtils.generateUploadString(
            new Date(),
            this.currentLocation()?.location?.locationDetails.code || '',
            this.currentUser()?.loginId || '',
          ),
          fileName: fileData.fileName,
          fileSize: fileData.fileSize,
        };
      });

      this.form.reset({
        sortDate: this.commonUtils.getDateFromString(
          formatDate(this.form.value.sortDate, 'yyyy-MM-dd', 'en-US'),
        ),
        lengthInput: '1.0',
        widthInput: '1.0',
        heightInput: '1.0',
      });
      this.fileUploadResults.set(fileResult);
    });
  }
}
