import type { ColumnConfig } from '@table-components/table/table.model';

export const CONST = {
  HEADER: $localize`Cross Reference Scan`,
  CLEAR: $localize`Clear`,
  SUBMIT: $localize`Submit`,
  OLD: $localize`Old Tracking Number`,
  NEW: $localize`New Tracking Number`,
  PLACEHOLDER: $localize`Enter Tracking Number`,
  INVALID: $localize`Invalid Tracking Number`,
  SAME: $localize`Both tracking number are same`,

  SUCCESS_MODAL: {
    HEADER: $localize`Success`,
    CONFIRM_BUTTON: $localize`Ok`,
    REJECT_BUTTON: $localize`Undo`,
  },
};

export const FORM_CONTROLS = {
  OLD: 'trackNo',
  NEW: 'altTrackNo',
};

export enum ColumnIds {
  OLD_TRACKING_NUMBER = 'oldTrackingNumber',
  NEW_TRACKING_NUMBER = 'newTrackingNumber',
}

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: ColumnIds.OLD_TRACKING_NUMBER,
    title: CONST.OLD,
    isUpperCase: true,
  },
  {
    key: ColumnIds.NEW_TRACKING_NUMBER,
    title: CONST.NEW,
    isUpperCase: true,
  },
];

export type CrossReference = {
  oldTrackingNumber: string;
  newTrackingNumber: string;
};
