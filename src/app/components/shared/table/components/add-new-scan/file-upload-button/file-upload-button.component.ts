import { Component, input, output } from '@angular/core';
import { IonButton, IonIcon } from '@ionic/angular/standalone';
import { CONSTS } from '../add-new-scan.constants';

@Component({
  selector: 'app-file-upload-button',
  imports: [IonButton, IonIcon],
  templateUrl: './file-upload-button.component.html',
  styleUrl: './file-upload-button.component.scss',
})
export class FileUploadButtonComponent {
  readonly disabled = input<boolean>(false);

  uploadClick = output<void>();

  readonly CONSTS = CONSTS;
}
