import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { BUTTON_TYPES } from 'src/app/components/shared/modal/components/modal-frame/modal-frame.constants';
import { IMAGE_SRC } from 'src/app/components/shared/shared-constants';
import { CONSTS, TrackingNumber } from './enter-shipper.constants';

@Component({
  selector: 'app-enter-shipper',
  templateUrl: './enter-shipper.component.html',
  styleUrls: ['./enter-shipper.component.scss'],
  standalone: false,
})
export class EnterShipperComponent {
  readonly CONSTANTS = CONSTS;
  readonly IMAGES = IMAGE_SRC;
  readonly BUTTON_TYPES = BUTTON_TYPES;

  trackingNumberItem!: TrackingNumber;

  constructor(
    @Inject(MAT_DIALOG_DATA)
    public data: { trackingNumberItem: TrackingNumber },
    public dialogRef: MatDialogRef<EnterShipperComponent>,
  ) {
    this.trackingNumberItem = { ...this.data.trackingNumberItem };
  }

  get shipperId() {
    return this.trackingNumberItem?.shipperId || '';
  }
}
