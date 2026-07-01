import { Component, Input } from '@angular/core';
import { Dictionary } from 'src/app/core/models/common/generic.type.model';

@Component({
  selector: 'app-pdf-report-generator',
  templateUrl: './pdf-report-generator.component.html',
  standalone: false,
})
export class PdfReportGeneratorComponent<T> {
  @Input() colums!: string[];
  @Input() columsData!: Dictionary<T>[];
  @Input() dataFields!: string[];
  @Input() hasSingleSubHeaderView = true;
  @Input() hasTotalRow = false;
  @Input() isNonTableView = false;
  @Input() dataRowHeight = 30;
  @Input() columnDataFontSize = '12px';
  @Input() tableFontSize = '12px';
}
