import { inject, signal } from '@angular/core';
import type { InterceptSummary } from '@models/position-operations/intercepts.model';
import { RevenueRecoveryService } from '@services/revenue-recovery/revenue-recovery.service';
import { CommonUtils } from '@utils/common/common.utils';
import { finalize, map, take } from 'rxjs';

export class Intercept {
  protected readonly intercepts = signal<InterceptSummary[]>([]);
  protected readonly _revenueRecoveryService = inject(RevenueRecoveryService);
  readonly commonUtils = inject(CommonUtils);

  getIntercepts() {
    return this._revenueRecoveryService.getIntercepts().pipe(
      take(1),
      map((data) => {
        this.intercepts.set(data?.response.intercepts || []);
      }),
      finalize(() => {}),
    );
  }
}
