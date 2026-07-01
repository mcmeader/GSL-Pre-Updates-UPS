import { Component, Input } from '@angular/core';
import { CONST } from './intercept-summary-expanded-row.constant';
import { InterceptSummary } from 'src/app/core/models/position-operations/intercepts.model';

@Component({
  selector: 'app-intercept-summary-expanded-row',
  templateUrl: './intercept-summary-expanded-row.component.html',
  styleUrls: ['./intercept-summary-expanded-row.component.scss'],
  standalone: false,
})
export class InterceptSummaryExpandedRowComponent {
  @Input() expandedElement!: InterceptSummary | null;
  readonly CONST = CONST;
  readonly loadAllowed: string = 'Y';
  readonly loadNotAllowed: string = 'N';
}
