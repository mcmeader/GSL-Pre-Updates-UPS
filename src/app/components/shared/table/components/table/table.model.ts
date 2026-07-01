import type { TemplateRef } from '@angular/core';

export type ColumnConfig = {
  key: string;
  title: string;
  canSort?: boolean;
  hasCustomHeader?: boolean;
  hasRender?: boolean;
  isUpperCase?: boolean;
  hasRowSpan?: boolean;
  headerClass?: string;
};

export interface CustomInputs {
  customColumn: TemplateRef<{
    $implicit: ColumnConfig;
    columnItem: ColumnConfig;
    columnConfig: ColumnConfig;
    index: number;
  }>;
  customHeader?: TemplateRef<{
    $implicit: ColumnConfig;
    columnItem: ColumnConfig;
    columnConfig: ColumnConfig;
    index: number;
  }>;
}

export interface ColumnFieldInputs {
  dateColumnField: string;
  dropdownColumnFields: string[];
}

export interface GroupInputs {
  groupDataRows: Record<string, number[]> | undefined;
  groupFieldName: string;
}

export interface RequiredInputs {
  maxHeight: number;
  data: unknown[];
  columns: ColumnConfig[];
  displayedColumns: string[];
}
