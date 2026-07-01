import { DragDropModule } from '@angular/cdk/drag-drop';
import type { OnInit } from '@angular/core';
import { Component, input, output } from '@angular/core';
import {
  IonButton,
  IonCol,
  IonGrid,
  IonIcon,
  IonRow,
} from '@ionic/angular/standalone';
import type { ButtonInfo } from './modal-frame.constants';
import { BUTTON_TYPES, CONSTANTS } from './modal-frame.constants';

@Component({
  selector: 'app-modal-frame',
  imports: [DragDropModule, IonButton, IonCol, IonGrid, IonIcon, IonRow],
  templateUrl: './modal-frame.component.html',
  styleUrls: ['./modal-frame.component.scss'],
})
export class ModalFrameComponent implements OnInit {
  readonly headerText = input.required<string>();
  readonly hasHeaderCloseButton = input(true);
  readonly rightButton = input<ButtonInfo>({
    text: '',
    imageSrc: '',
    type: BUTTON_TYPES.NONE,
    disable: false,
  });
  readonly leftButton = input<ButtonInfo>({
    text: '',
    imageSrc: '',
    type: BUTTON_TYPES.NONE,
    disable: false,
  });

  readonly emitExit = output<void>();
  readonly emitLeftClick = output<void>();
  readonly emitRightClick = output<void>();

  readonly CONSTS = CONSTANTS;
  readonly BUTTON_TYPE = BUTTON_TYPES;

  showFooter!: boolean;

  ngOnInit(): void {
    this.showFooter =
      this.leftButton().type !== this.BUTTON_TYPE.NONE ||
      this.rightButton().type !== this.BUTTON_TYPE.NONE;
  }

  clickExit() {
    this.emitExit.emit();
  }

  clickLeft() {
    this.emitLeftClick.emit();
  }

  clickRight() {
    this.emitRightClick.emit();
  }
}
