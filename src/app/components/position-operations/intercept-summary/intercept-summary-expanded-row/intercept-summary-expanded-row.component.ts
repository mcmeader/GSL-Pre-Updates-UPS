import { Component, input } from '@angular/core';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { InterceptSummary } from '@models/position-operations/intercepts.model';
import { CONST } from './intercept-summary-expanded-row.constant';

@Component({
  selector: 'app-intercept-summary-expanded-row',
  templateUrl: './intercept-summary-expanded-row.component.html',
  styleUrls: ['./intercept-summary-expanded-row.component.scss'],
  imports: [IonRow, IonCol],
})
export class InterceptSummaryExpandedRowComponent {
  readonly expandedElement = input.required<InterceptSummary | null>();

  readonly CONST = CONST;

  readonly loadAllowed: string = 'Y';
  readonly loadNotAllowed: string = 'N';
}
