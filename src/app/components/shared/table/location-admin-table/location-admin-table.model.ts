import { AdminSearchCriteria } from '@enums/admin-search-criteria.enum';

export interface OptionInput {
  value: string;
  name: string;
}

export interface RadioInput {
  header: string;
  model: AdminSearchCriteria;
}

export interface RequiredInputs {
  isAdminSearch: boolean;
  headerText: string;
  hasRadioButton: boolean;
}
