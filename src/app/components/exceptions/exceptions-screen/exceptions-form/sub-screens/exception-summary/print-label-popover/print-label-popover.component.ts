import { Component, Input, OnInit, output } from '@angular/core';
import { PrintLabel } from 'src/app/core/models/exceptions/exceptions-page/exceptions-summary.model';
import {
  ADL,
  ICN,
  INF,
  LABELS,
  LabelOption,
  RTS,
  ReturnOption,
} from './print-label-popover.constants';

@Component({
  selector: 'app-print-label-popover',
  templateUrl: './print-label-popover.component.html',
  styleUrls: ['./print-label-popover.component.scss'],
  standalone: false,
})
export class PrintLabelPopoverComponent implements OnInit {
  @Input({ required: true }) options!: PrintLabel[];

  selectedOption = output<ReturnOption>();
  readonly LABELS = LABELS;

  availableOptions!: LabelOption[];

  ngOnInit(): void {
    this.availableOptions = this.options
      .map((val) => {
        switch (val.labelType) {
          case LABELS.RTS:
            return { ...RTS, data: val };
          case LABELS.ADL:
            return { ...ADL, data: val };
          case LABELS.INF:
            return { ...INF, data: val };
          case LABELS.ICN:
            return { ...ICN, data: val };
          default:
            //SHOULD NEVER OCCUR
            throw new Error('Missing Label Type!');
        }
      })
      .sort((a, b) => a.label.localeCompare(b.label));
  }

  printLabel(_label: LabelOption) {
    if (_label.data) {
      this.selectedOption.emit({
        data: _label.data,
        filename: _label.filename,
      });
    }
  }
}
