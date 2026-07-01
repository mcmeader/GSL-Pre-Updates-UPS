import type { Country } from '@models/admin/location-admin.model';
import type { Language } from '@models/languages.model';

export interface IOption {
  label: string | boolean;
  value: string | number | boolean | Language | Country | null;
  // optional field for location and group id, required for add-user / edit-user request body
  optionId?: string | number | undefined | null;
  tooltip?: string | undefined;
}

export interface RequiredInputs {
  label: string;
  options: IOption[];
}
