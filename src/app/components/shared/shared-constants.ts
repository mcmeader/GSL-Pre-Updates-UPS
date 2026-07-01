import type { Items } from '@common-models/items.model';

export const ACTIONS_TEXT = $localize`Actions`.toUpperCase();
export const NO_RESULTS = $localize`No Results Found!`;
export const EXCEL_SHEET_NAME = $localize`Sheet1`;
export const CONFIRM_BUTTON = $localize`Yes`;
export const REJECT_BUTTON = $localize`No`;
export const ERROR_TEXT = `error`;

export const STATUS_OPTIONS = {
  ALL_SELECTED: $localize`All`,
  SOME_SELECTED: $localize`Multiple`,
  ACTIVE: $localize`Active`,
  SUSPENDED: 'Suspended',
  DEACTIVATED: 'Deactivated',
  INACTIVE: 'Inactive',
};

export const VALIDATION_MESSAGE = {
  REQUIRED: $localize`! Required`,
  NON_ZERO: $localize`! Cannot be 0`,
  INVALID_RANGE: $localize`Range should be between %min and %max`,
  MINIMUM: $localize`! Minimum %s length`,
  MAXIMUM: $localize`! Maximum %s length`,
  INVALID_EMAIL: $localize`! Enter valid email`,
  DUPLICATED_VALUE: $localize`! %s already exists`,
  INVALID_VALUE: $localize`! Invalid %s`,
  DATE_ERROR: $localize`! From Date must not be later than To Date`,
  MIN_VALUE: $localize`! Min value: %s`,
  MAX_VALUE: $localize`! Max value: %s`,
};

export const STOP_TYPE_OPTIONS = {
  ALL_SELECTED: $localize`All`,
  SOME_SELECTED: $localize`Multiple`,
  ON_DEMAND: $localize`OnDemand`,
  SCHEDULED: $localize`Scheduled`,
};

export const STOP_TYPES: Items[] = [
  { id: 'OnDemand', src: 'assets/phone.svg', selected: true },
  { id: 'Scheduled', src: 'assets/pickup.svg', selected: true },
];

export const SELECT_ALL_TEXT = STATUS_OPTIONS.ALL_SELECTED;
