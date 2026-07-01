import { Component, input } from '@angular/core';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import type { FileUploadResults } from '@models/file-upload-results.model';
import { FileSizePipe } from '../pipes/file-size/file-size.pipe';
import { FILE_UPLOAD_RESPONSE_CONSTANTS } from './file-upload-results.constants';

@Component({
  selector: 'app-file-upload-results',
  templateUrl: './file-upload-results.component.html',
  styleUrl: './file-upload-results.component.scss',
  imports: [IonRow, IonCol, FileSizePipe],
})
export class FileUploadResultsComponent {
  readonly response = input.required<FileUploadResults>();
  readonly invalidItems = input<string | string[]>();
  CONSTANTS = FILE_UPLOAD_RESPONSE_CONSTANTS;
}
