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
