import { NgTemplateOutlet } from '@angular/common';
import type { OnInit } from '@angular/core';
import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { PackageStatusDetails } from '@models/package-status-details.model';
import { ModalFrameComponent } from '../modal-frame/modal-frame.component';
import type { PackageModalData } from './package-status-details.constants';
import {
  CONSTANTS,
  MOCK_STATUS_DATA,
} from './package-status-details.constants';

@Component({
  selector: 'app-package-status-details',
  templateUrl: './package-status-details.component.html',
  styleUrls: ['./package-status-details.component.scss'],
  imports: [ModalFrameComponent, IonRow, IonCol, NgTemplateOutlet],
})
export class PackageStatusDetailsComponent implements OnInit {
  readonly dialogData = inject<PackageModalData>(MAT_DIALOG_DATA);
  private readonly dialogRef =
    inject<MatDialogRef<PackageModalData>>(MatDialogRef);

  readonly CONST = CONSTANTS;

  statusData!: PackageStatusDetails;
  colSize = 3;
  isSmartValue = false;

  ngOnInit(): void {
    this.isSmartValue = this.dialogData.isSmartValue;
    this.colSize = this.isSmartValue ? 3 : 4;
    this.statusData = this.dialogData.packageStatusDetails || MOCK_STATUS_DATA;
    this.statusData.trackingNumber = this.dialogData.trackingNumber;
    //TODO: Call BE api to get status detail
  }

  onExit(): void {
    this.dialogRef.close();
  }
}
