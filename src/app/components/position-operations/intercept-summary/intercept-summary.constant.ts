import { Items } from 'src/app/core/models/common/items.model';
import { InterceptSummary } from 'src/app/core/models/position-operations/intercepts.model';

export enum ColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  STATUS = 'status',
  INTERCEPT_TYPE = 'interceptType',
  TIME = 'time',
  DATE = 'date',
  REASON = 'reason',
  ACTION = 'action',
}

export const CONST = {
  INTERCEPT_SUMMARY: $localize`Intercept Summary`,
  ADD_LOCAL: $localize`Add Local`,
  ENTER_TIME: $localize`Enter Time`,
  SELECT_DATE: $localize`Select Date`,
  ENTER_TRACKING_NO: $localize`Enter Tracking Number`,
  CANCEL: $localize`Cancel`,
  WARNING_MODAL: {
    BODY: $localize`Are you sure you want to cancel the intercept for tracking number:`,
    HEADER: $localize`ALERT!`,
    RESPONSE_YES: $localize`Yes`,
    RESPONSE_NO: $localize`No`,
  },
};

export const ColumnText = {
  TRACKING_NUMBER: $localize`Tracking Number`,
  STATUS: $localize`Status`,
  INTERCEPT_TYPE: $localize`Intercept Type`,
  TIME: $localize`Time`,
  DATE: $localize`Date`,
  REASON: $localize`Reason`,
  ACTION: $localize`Action`,
};

export const EXCEL_FILE_NAME = $localize`intercept-summary`;

export const STATUS_OPTIONS: Items[] = [
  { id: 'Active', selected: true },
  { id: 'Intercepted', selected: true },
  { id: 'Linked', selected: true },
];

export const INTERCEPT_TYPE_OPTIONS: Items[] = [
  { id: 'DCR', selected: true },
  { id: 'UDI', selected: true },
  { id: 'UII', selected: true },
  { id: 'UPR', selected: true },
  { id: 'DCO', selected: true },
  { id: 'LOC', selected: true },
];

export const MOCK_TABLE_CONSTS: InterceptSummary[] = [
  {
    trackingNumber: '1Z9320939893893289939',
    status: 'Intercepted',
    interceptType: 'DCO',
    time: '09:15',
    date: 'May 6, 2023',
    reason: 'Deliv to Ap',
    packageScanInfo: {
      trackingNo: '1Z9320939893893289939',
      status: 'Intercepted',
    },
  },
  {
    trackingNumber: '1Z9320939893893289939',
    status: 'Active',
    interceptType: '_',
    time: '_',
    date: '_',
    reason: 'Local Intercept Request',
  },
  {
    trackingNumber: '1Z9320939893893289924',
    status: 'Active',
    interceptType: 'UDI',
    time: '08:15',
    date: 'May 6, 2023',
    reason: 'Reroute',
  },
  {
    trackingNumber: '1Z93209398938932899324',
    status: 'Active',
    interceptType: 'UII',
    time: '09:15',
    date: 'May 5, 2023',
    reason: 'Deliv to Ap',
  },

  {
    trackingNumber: '1Z9320939893893289972',
    status: 'Linked',
    interceptType: 'UDI',
    time: '07:15',
    date: 'May 8, 2023',
    reason: 'Reroute',
  },
  {
    trackingNumber: '1Z9320939893893289987',
    status: 'Linked',
    interceptType: 'UPR',
    time: '09:15',
    date: '_',
    reason: 'Rescheduled',
  },
  {
    trackingNumber: '1Z9320939893893289989',
    status: 'Active',
    interceptType: 'UPR',
    time: '09:15',
    date: 'May 12, 2023',
    reason: 'Rescheduled',
  },
  {
    trackingNumber: '1Z9320939893893289992',
    status: 'Linked',
    interceptType: 'LOC',
    time: '09:15',
    date: 'May 10, 2023',
    reason: 'Rescheduled',
  },
  {
    trackingNumber: '1Z9320939893893289998',
    status: 'Active',
    interceptType: 'LOC',
    time: '09:15',
    date: 'May 2, 2023',
    reason: 'Deliv to Ap',
  },
  {
    trackingNumber: '1Z9320939893893289934',
    status: 'Intercepted',
    interceptType: 'DCO',
    time: '09:15',
    date: 'May 8, 2023',
    reason: 'Redelto Add',
  },
  {
    trackingNumber: '1Z9320939893893289936',
    status: 'Intercepted',
    interceptType: 'UII',
    time: '09:15',
    date: 'May 6, 2023',
    reason: 'Redelto Add',
  },
  {
    trackingNumber: '1Z9320939893893289939',
    status: 'Active',
    interceptType: 'UII',
    time: '09:15',
    date: 'May 6, 2023',
    reason: 'Reroute',
  },
  {
    trackingNumber: '1Z9320939893893289936',
    status: 'Linked',
    interceptType: 'DCO',
    time: '09:15',
    date: 'May 4, 2023',
    reason: 'Reroute',
  },
  {
    trackingNumber: '1Z9320939893893289933',
    status: 'Linked',
    interceptType: 'UPR',
    time: '09:15',
    date: 'May 6, 2023',
    reason: 'Deliv to Ap',
  },

  {
    trackingNumber: '1Z9320939893893289924',
    status: 'Linked',
    interceptType: 'UII',
    time: '09:15',
    date: 'May 6, 2023',
    reason: 'Rescheduled',
  },
];
