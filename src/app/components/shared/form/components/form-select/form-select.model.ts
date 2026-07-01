import { Country } from 'src/app/core/models/admin/location-admin.model';
import { Language } from 'src/app/core/models/languages.model';

export interface IOption {
  label: string | boolean;
  value: string | number | boolean | Language | Country | null;
  // optional field for location and group id, required for add-user / edit-user request body
  optionId?: string | number | undefined | null;
  tooltip?: string | undefined;
}
