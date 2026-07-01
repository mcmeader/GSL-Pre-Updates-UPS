import { FormControl, FormGroup } from '@angular/forms';
import { Options } from '../../../shared/report-format/report-format.constants';

type DryIceFormField = {
  date: FormControl<Date>;
  route: FormControl<string>;
  reportFormat: FormControl<Options>;
};

export type DryIceForm = FormGroup<DryIceFormField> | null;
