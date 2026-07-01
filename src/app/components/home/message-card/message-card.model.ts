import type { HomeMessage } from '@models/home/message.model';

export interface RequiredInputs {
  index: number;
  messageInput: HomeMessage;
  canSeeButtons: boolean;
}
