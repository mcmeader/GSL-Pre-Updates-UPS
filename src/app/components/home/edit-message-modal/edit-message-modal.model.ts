import type { FormControl } from '@angular/forms';
import type { HomeMessage } from '@models/home/message.model';
import type { IOption } from '@shared/form/form-select/form-select.model';

export interface MessageForm {
  id: FormControl<number | null>;
  headerText: FormControl<string>;
  bodyText: FormControl<string>;
  hasDateTime: FormControl<boolean>;
  displayType: FormControl<IOption | undefined>;
  startDate: FormControl<Date>;
  endDate: FormControl<Date>;
  startTime: FormControl<string>;
  endTime: FormControl<string>;
}

export interface MessageModalInput {
  data: HomeMessage | undefined;
  edit: boolean;
}
