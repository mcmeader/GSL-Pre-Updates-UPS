import { Component } from '@angular/core';
import { IMAGE_SRC } from '../shared/shared-constants';
import {
  MESSAGES,
  MESSAGING_LABEL,
  Message,
  RECIPIENT_LIST,
  SORT_BY_OPTIONS,
} from './messaging.constants';

@Component({
  selector: 'app-messaging',
  templateUrl: './messaging.component.html',
  styleUrls: ['./messaging.component.scss'],
  standalone: false,
})
export class MessagingComponent {
  readonly CONST = MESSAGING_LABEL;
  readonly IMAGES = IMAGE_SRC;

  messageList = MESSAGES;
  subject!: string | null;
  selectedMessage!: Message | null;
  isNew = true;
  messageText = '';
  isResponseRequired = false;
  createNewMessage: Message | null = null;
  recepientList = RECIPIENT_LIST;
  showSortByOption = false;
  sortByOptions = SORT_BY_OPTIONS;
  changeMessage(message: Message, index: number) {
    this.selectedMessage = { ...message, index };
    this.isNew = false;
    this.createNewMessage = null;
  }
  newMessage() {
    this.isNew = true;
    this.selectedMessage = null;
    this.createNewMessage = null;
    this.subject = null;
  }
  sendMessage() {
    this.createNewMessage = {
      version: 'V123HD',
      route: 'Route 033',
      time: new Date(),
      subject: 'Need to complete these',
      message: this.messageText,
      isWarning: this.isResponseRequired,
      priority: 'LOW',
      flagType: 'outline',
    };

    this.messageText = '';
    this.isResponseRequired = false;
  }
}
