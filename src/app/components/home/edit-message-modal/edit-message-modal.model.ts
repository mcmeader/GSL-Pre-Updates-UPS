import { FormControl } from '@angular/forms';
import { HomeMessage } from 'src/app/core/models/home/message.model';
import { IOption } from '../../shared/form/components/form-select/form-select.model';

export interface MessageForm {
  id: FormControl<number | null>;
  headerText: FormControl<string>;
  bodyText: FormControl<string>;
  hasDateTime: FormControl<boolean>;
  displayType: FormControl<IOption>;
  startDate: FormControl<Date>;
  endDate: FormControl<Date>;
  startTime: FormControl<string>;
  endTime: FormControl<string>;
}

export interface MessageModalInput {
  data: HomeMessage | undefined;
  edit: boolean;
}
