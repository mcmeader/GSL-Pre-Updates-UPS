import { Location } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { MsalService } from '@azure/msal-angular';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { from, mergeMap, of, take } from 'rxjs';
import { CONSTS } from './logout.constants';

@Component({
  selector: 'app-logout',
  standalone: true,
  templateUrl: './logout.component.html',
})
export class LogoutComponent implements OnInit {
  readonly msalService = inject(MsalService);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly location = inject(Location);

  ngOnInit(): void {
    this.commonPopupUtils
      .openWarningModal({
        header: CONSTS.HEADER,
        body: CONSTS.CONFIRMATION,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.handleAcceptClick();
        }
        if (resp.button === BUTTON_CLICK.REJECT) {
          this.handleBackClick();
        }
      });
  }

  private handleAcceptClick(): void {
    from(this.msalService.instance.initialize())
      .pipe(
        take(1),
        mergeMap(() => {
          const activeAccount =
            this.msalService.instance.getActiveAccount() ??
            this.msalService.instance.getAllAccounts()[0];

          localStorage.clear();
          sessionStorage.clear();
          if (activeAccount) {
            this.msalService.instance.logoutRedirect({
              account: activeAccount,
            });

            return from(
              this.msalService.instance.clearCache({
                correlationId: 'test-clear-cache',
                account: activeAccount,
              }),
            );
          }
          return of();
        }),
      )
      .subscribe();
  }

  private handleBackClick(): void {
    this.location.back();
  }
}
