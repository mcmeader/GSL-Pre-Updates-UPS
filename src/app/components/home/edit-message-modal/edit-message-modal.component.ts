import {
  Component,
  CUSTOM_ELEMENTS_SCHEMA,
  inject,
  type OnDestroy,
  type OnInit,
} from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { HomeMessage } from '@models/home/message.model';
import { MESSAGE_TYPE } from '@models/home/message.model';
import { HomeMessageService } from '@services/home/home-message.service';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormDatePickerComponent } from '@shared/form/form-date-picker/form-date-picker.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTimePickerComponent } from '@shared/form/form-time-picker/form-time-picker.component';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import type { Toolbar } from 'ngx-editor';
import { Editor, NgxEditorComponent, NgxEditorMenuComponent } from 'ngx-editor';
import { finalize } from 'rxjs';
import { CONSTS, DISPLAY_OPTIONS } from './edit-message-modal.constants';
import type {
  MessageForm,
  MessageModalInput,
} from './edit-message-modal.model';

@Component({
  selector: 'app-edit-message-modal',
  imports: [
    FormCheckboxComponent,
    FormDatePickerComponent,
    FormSelectComponent,
    FormTimePickerComponent,
    IonCol,
    IonRow,
    ModalFrameComponent,
    NgxEditorComponent,
    NgxEditorMenuComponent,
    ReactiveFormsModule,
  ],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
  templateUrl: './edit-message-modal.component.html',
  styleUrl: './edit-message-modal.component.scss',
})
export class EditMessageModalComponent implements OnInit, OnDestroy {
  readonly inputData = inject<MessageModalInput>(MAT_DIALOG_DATA);
  private readonly dialogRef = inject(MatDialogRef<EditMessageModalComponent>);
  private readonly homeService = inject(HomeMessageService);

  readonly BUTTON_TYPES = BUTTON_TYPES;
  readonly CONSTS = CONSTS;
  readonly DISPLAY_OPTIONS = DISPLAY_OPTIONS;

  bodyEditor!: Editor;
  headerEditor!: Editor;
  messageForm!: FormGroup<MessageForm>;
  customToolbar: Toolbar = [
    ['bold', 'italic', 'underline', 'bullet_list', 'ordered_list', 'link'],
  ];
  defaultDate = new Date();
  defaultTime = '';

  ngOnDestroy(): void {
    this.headerEditor.destroy();
    this.bodyEditor.destroy();
  }

  initializeForm(
    defaultValues: HomeMessage | undefined,
  ): FormGroup<MessageForm> {
    const start = defaultValues?.start ?? new Date();
    const end = defaultValues?.start ?? new Date();

    return new FormGroup<MessageForm>({
      id: new FormControl(defaultValues?.id ?? null),
      headerText: new FormControl(defaultValues?.header ?? '', {
        validators: Validators.required,
        nonNullable: true,
      }),
      bodyText: new FormControl(defaultValues?.body ?? '', {
        validators: Validators.required,
        nonNullable: true,
      }),
      hasDateTime: new FormControl(true, { nonNullable: true }),
      displayType: new FormControl(
        defaultValues?.displayType
          ? DISPLAY_OPTIONS[defaultValues.displayType]
          : DISPLAY_OPTIONS[0],
        { nonNullable: true },
      ),
      startDate: new FormControl(start ?? new Date(), { nonNullable: true }),
      endDate: new FormControl(end ?? new Date(), { nonNullable: true }),
      startTime: new FormControl(`${start.getHours()}:${start.getMinutes()}`, {
        nonNullable: true,
      }),
      endTime: new FormControl(`${end.getHours()}:${end.getMinutes()}`, {
        nonNullable: true,
      }),
    });
  }

  ngOnInit(): void {
    this.headerEditor = new Editor();
    this.bodyEditor = new Editor();
    this.messageForm = this.initializeForm(this.inputData.data);
  }

  clickExit(): void {
    this.dialogRef.close();
  }

  clickSave(): void {
    const formattedForm: HomeMessage = {
      id: this.messageForm.get('id')?.value || null,
      header: this.messageForm.get('headerText')?.value || '',
      body: this.messageForm.get('bodyText')?.value || '',
      displayType:
        (this.messageForm.get('displayType')?.value?.value as MESSAGE_TYPE) ||
        MESSAGE_TYPE.INFO,
      start: this.messageForm.get('hasDateTime')?.value
        ? this.formatDate(
            this.messageForm.get('startDate')?.value ?? new Date(),
            this.messageForm.get('startTime')?.value ?? '00:00',
          )
        : null,
      end: this.messageForm.get('hasDateTime')?.value
        ? this.formatDate(
            this.messageForm.get('endDate')?.value ?? new Date(),
            this.messageForm.get('endTime')?.value ?? '00:00',
          )
        : null,
    };

    if (this.inputData?.edit) {
      this.homeService
        .editMessage(formattedForm)
        .pipe(
          finalize(() => {
            this.dialogRef.close(true);
          }),
        )
        .subscribe();
    } else {
      this.homeService
        .addNewMessage(formattedForm)
        .pipe(
          finalize(() => {
            this.dialogRef.close(true);
          }),
        )
        .subscribe();
    }
  }

  toggleDateTime(): void {
    if (this.messageForm.get('hasDateTime')?.value) {
      this.messageForm.get('startDate')?.disable();
      this.messageForm.get('endDate')?.disable();
      this.messageForm.get('startTime')?.disable();
      this.messageForm.get('endTime')?.disable();
    } else {
      this.messageForm.get('startDate')?.enable();
      this.messageForm.get('endDate')?.enable();
      this.messageForm.get('startTime')?.enable();
      this.messageForm.get('endTime')?.enable();
    }
  }

  private formatDate(date: Date, time: string): any {
    const newDate = date;
    const startTime = time?.split(':');
    date.setHours(Number.parseInt(startTime[0] ?? ''));
    date.setMinutes(Number.parseInt(startTime[1] ?? ''));
    return newDate;
  }
}
