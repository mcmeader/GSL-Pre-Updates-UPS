import { Items } from '@common-models/items.model';
import { ACTIONS_TEXT, STATUS_OPTIONS } from '@shared/shared-constants';

export enum ColumnIds {
  EMPLOYEE_ID = 'employeeId',
  EMAIL = 'email',
  LAST_NAME = 'lastName',
  FIRST_NAME = 'firstName',
  LAST_USED = 'lastUsed',
  ADDED = 'addedDate',
  ADDED_BY = 'addedBy',
  ENABLED = 'enabled',
  ACTIONS = 'actions',
}

export const ColumnText = {
  EMPLOYEE_ID: $localize`Employee Id`.toUpperCase(),
  DRIVER_ID: $localize`Driver ID`.toUpperCase(),
  EMAIL: $localize`Email`.toUpperCase(),
  LAST_NAME: $localize`Last Name`.toUpperCase(),
  FIRST_NAME: $localize`First Name`.toUpperCase(),
  LAST_USED: $localize`Last Used`.toUpperCase(),
  ADDED: $localize`Added`.toUpperCase(),
  ADDED_BY: $localize`Added By`.toUpperCase(),
  OS: $localize`OS`,
  BUILD_VERSION: $localize`Build Version`.toUpperCase(),
  MODEL: $localize`Model`.toUpperCase(),
  ENABLED: $localize`Active`.toUpperCase(),
  ACTIONS: ACTIONS_TEXT,
};

export const STATUS_ICONS: Items[] = [
  { id: STATUS_OPTIONS.ACTIVE, src: 'assets/active.svg', selected: true },
  { id: STATUS_OPTIONS.DEACTIVATED, src: 'assets/cancel.svg', selected: true },
];

export const DISPLAY_TEXT = {
  WELCOME_TEXT: $localize`Device Admin`,
  ACTIONS: ACTIONS_TEXT,
};

export const EXCEL_COLUMNS = [
  $localize`Employee Id`.toUpperCase(),
  $localize`Email`.toUpperCase(),
  $localize`Last Name`.toUpperCase(),
  $localize`First Name`.toUpperCase(),
  $localize`Last Used`.toUpperCase(),
  $localize`Added`.toUpperCase(),
  $localize`Added By`.toUpperCase(),
  $localize`Active`.toUpperCase(),
];

export const EXCEL_FILE_NAME = 'device-admin-data';
