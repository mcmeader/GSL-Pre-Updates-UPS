import type { FormGroup } from '@angular/forms';

export interface ConfigurationSection {
  header: string;
  data: ConfigObject[];
}

export interface ConfigObject {
  label: string;
  control: string;
  hasTooltip: boolean;
  tooltipText?: string;
  isExpandable: boolean;
  expanded: boolean;
  expandableIndex?: number;
}

export interface RequiredInputs {
  form: FormGroup;
  inputData: ConfigObject;
  disable: boolean;
}
