import type { FormGroup } from '@angular/forms';
import { FileParseType } from '@shared/modal/file-upload/file-upload.constants';

export interface RequiredInputs {
  form: FormGroup;
  isFormSubmitted: boolean;
  hasLocationControl: boolean;
  fileType: FileParseType;
}
