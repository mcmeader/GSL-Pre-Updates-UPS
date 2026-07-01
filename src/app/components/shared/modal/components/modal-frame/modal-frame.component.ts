import { DragDropModule } from '@angular/cdk/drag-drop';
import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import {
  IonButton,
  IonCol,
  IonGrid,
  IonIcon,
  IonRow,
} from '@ionic/angular/standalone';
import { IMAGE_SRC } from '../../../shared-constants';
import { BUTTON_TYPES, ButtonInfo, CONSTANTS } from './modal-frame.constants';

@Component({
  selector: 'app-modal-frame',
  imports: [
    IonGrid,
    IonRow,
    IonCol,
    IonIcon,
    IonButton,
    CommonModule,
    DragDropModule,
  ],
  templateUrl: './modal-frame.component.html',
  styleUrls: ['./modal-frame.component.scss'],
})
export class ModalFrameComponent implements OnInit {
  @Input() headerText!: string;
  @Input() hasHeaderCloseButton = true;
  @Input() rightButton: ButtonInfo = {
    text: '',
    imageSrc: '',
    type: BUTTON_TYPES.NONE,
    disable: false,
  };
  @Input() leftButton: ButtonInfo = {
    text: '',
    imageSrc: '',
    type: BUTTON_TYPES.NONE,
    disable: false,
  };

  @Output() emitExit = new EventEmitter<string>();
  @Output() emitLeftClick = new EventEmitter<string>();
  @Output() emitRightClick = new EventEmitter<string>();

  readonly IMAGES = IMAGE_SRC;
  readonly CONSTS = CONSTANTS;
  readonly BUTTON_TYPE = BUTTON_TYPES;

  showFooter!: boolean;

  ngOnInit(): void {
    this.showFooter =
      this.leftButton.type !== this.BUTTON_TYPE.NONE ||
      this.rightButton.type !== this.BUTTON_TYPE.NONE;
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
