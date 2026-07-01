import { Component } from '@angular/core';
import { SORT_OPTIONS } from './outbound-scan-gle.constant';
import { IMAGE_SRC } from '../../shared/shared-constants';

@Component({
  selector: 'app-outbound-scan-gle',
  templateUrl: './outbound-scan-gle.component.html',
  styleUrls: ['./outbound-scan-gle.component.scss'],
  standalone: false,
})
export class OutboundScanGleComponent {
  date: Date = new Date();

  minDate: Date = new Date(
    this.date.getFullYear(),
    this.date.getMonth(),
    this.date.getDate() - 30,
  );

  maxDate: Date = new Date(
    this.date.getFullYear(),
    this.date.getMonth(),
    this.date.getDate() + 7,
  );
  sortOption = SORT_OPTIONS;
  readonly SRC = IMAGE_SRC;
}
