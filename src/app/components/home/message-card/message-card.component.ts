import { Component, inject, input, output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import {
  IonButton,
  IonCard,
  IonCol,
  IonIcon,
  IonRow,
} from '@ionic/angular/standalone';
import type { HomeMessage } from '@models/home/message.model';
import { MESSAGE_TYPE } from '@models/home/message.model';
import { HomeMessageService } from '@services/home/home-message.service';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { take } from 'rxjs';
import { EditMessageModalComponent } from '../edit-message-modal/edit-message-modal.component';
import { CONSTS } from './message-card.constants';
import type { RequiredInputs } from './message-card.model';

@Component({
  selector: 'app-message-card',
  imports: [IonCard, IonRow, IonCol, IonIcon, IonButton],
  templateUrl: './message-card.component.html',
  styleUrl: './message-card.component.scss',
})
export class MessageCardComponent {
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly dialog = inject(MatDialog);
  private readonly homeService = inject(HomeMessageService);

  readonly requiredInputs = input.required<RequiredInputs>();

  reload = output<void>();

  readonly CONSTS = CONSTS;
  readonly MESSAGE_TYPE = MESSAGE_TYPE;

  clickDelete(message: HomeMessage): void {
    this.commonPopupUtils
      .openWarningModal({
        header: CONSTS.DELETE_MODAL.HEADER,
        body: CONSTS.DELETE_MODAL.BODY.replace('%s', message.header),
        confirmButtonText: CONSTS.DELETE_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CONSTS.DELETE_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.homeService
            .deleteMessage(message.id as number)
            .subscribe((value) => {
              if (value) {
                this.reload.emit();
              }
            });
        }
      });
  }

  clickEdit(message: HomeMessage): void {
    this.dialog
      .open(EditMessageModalComponent, {
        disableClose: true,
        width: '32vw',
        data: {
          data: message,
          edit: true,
        },
      })
      .afterClosed()
      .pipe(take(1))
      .subscribe((value) => {
        if (value) {
          this.reload.emit();
        }
      });
  }
}
