import { CommonModule } from '@angular/common';
import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SharedModule } from '../shared/shared.module';
import { MessagingComponent } from './messaging.component';
import { MessagingRoutingModule } from './messaging.routing.module';

@NgModule({
  declarations: [MessagingComponent],
  imports: [CommonModule, SharedModule, MessagingRoutingModule, FormsModule],
  exports: [],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MessagingModule {}
