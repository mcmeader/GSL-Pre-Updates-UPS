import { FormControl } from '@angular/forms';
import {
  ALERT_MODAL,
  DELETE_MODAL,
  STATUS_OPTIONS,
} from 'src/app/components/shared/shared-constants';
import { Items } from 'src/app/core/models/common/items.model';
import {
  InterceptIDO,
  InterceptSummary,
} from 'src/app/core/models/exceptions/intercepts.model';
import { Dropdown_Type } from './table-intercept-dropdown/table-intercept-dropdown.constants';

export type DateSelect = {
  placeholder: string;
  formControl: FormControl;
  minDate: Date;
  maxDate: Date;
};

export enum ColumnIds {
  TRACKING = 'trackingNumber',
  TYPE_COLUMN = 'type',
  REASON = 'reason',
  DATE = 'date',
  TIME = 'time',
  ROUTE = 'route',
  STATUS_COLUMN = 'status',
}

export const ColumnText = {
  TRACKING: $localize`Tracking Number`.toUpperCase(),
  TYPE: $localize`Type`.toUpperCase(),
  REASON: $localize`Reason`.toUpperCase(),
  DATE: $localize`Date`.toUpperCase(),
  TIME: $localize`Time`.toUpperCase(),
  ROUTE: $localize`Route`.toUpperCase(),
  STATUS: $localize`Status`.toUpperCase(),
};

export const SEARCH_PLACEHOLDER = {
  TRACKING: $localize`Enter Tracking Number(s)`,
  TYPE: $localize`Select`,
  START_DATE: $localize`Start Date`,
  END_DATE: $localize`End Date`,
  TIME: $localize`Enter Time`,
  ROUTE: $localize`Enter Route Id`,
  STATUS: STATUS_OPTIONS.ALL_SELECTED,
};

export const DISPLAY_TEXT = {
  WELCOME_TEXT: $localize`Intercept Summary`,
  ALL_TEXT: 'All',
  MODAL: {
    ...ALERT_MODAL,
    BODY: $localize`Selected Route ID can't be deleted. All pickups must be unassigned from Route prior to removal.`,
  },
  DELETE_MODAL: DELETE_MODAL,
};

export const EXCEL_FILE_NAME = 'exceptions-intercepts';

export const STATUS = {
  ACTIVE: STATUS_OPTIONS.ACTIVE,
  EMPTY: '',
  RESOLVED: `Resolved`,
  ALL: STATUS_OPTIONS.ALL_SELECTED,
};

export const REASON_DROPDOWN = [
  { id: `LEAVE AT`, selected: true },
  { id: `LWN`, selected: true },
  { id: `ADL DEL`, selected: true },
  { id: `RTS PENDING`, selected: true },
  { id: `AP NOT AVAIL`, selected: true },
  { id: `REROUTE`, selected: true },
  { id: `UPG REROUTE`, selected: true },
  { id: `SP UPG/CNTCT`, selected: true },
  { id: `UPGRADED`, selected: true },
  { id: `RET LOC PEND`, selected: true },
  { id: `RESCHEDULED`, selected: true },
  { id: `ADD MODIFY`, selected: true },
  { id: `UPG RET LOC`, selected: true },
  { id: `FRAUD HOLD`, selected: true },
  { id: `SP UPG TO AP`, selected: true },
];

export const TYPE = {
  ALL: STATUS_OPTIONS.ALL_SELECTED,
  DCR: `DCR`,
  UPR: `UPR`,
  PDI: `PDI`,
  CDI: `CDI`,
  DCO: `DCO`,
  ORE: `ORE`,
  UII: `UII`,
  UDI: `UDI`,
};

export const DEFAULT_STATUS: Items[] = [
  { id: STATUS.ACTIVE, selected: true },
  { id: STATUS.RESOLVED, selected: true },
];

export const DEFAULT_TYPE: Items[] = [
  { id: TYPE.CDI, selected: true },
  { id: TYPE.DCR, selected: true },
  { id: TYPE.UPR, selected: true },
  { id: TYPE.PDI, selected: true },
  { id: TYPE.DCO, selected: true },
  { id: TYPE.ORE, selected: true },
  { id: TYPE.UII, selected: true },
  { id: TYPE.UDI, selected: true },
];

export type DropdownData_Type = {
  instructions: string | null;
  firstRow: string[];
  secondRow: string[];
};

export const TIME_PLACEHOLDERS = {
  START_DATE: $localize`Start Date`,
  END_DATE: $localize`End Date`,
};

export const MOCK_INTERCEPT_SUMMARY: InterceptSummary[] = [
  {
    trackingNumber: '1ZXA57971308358890',
    type: 'PDI',
    reason: 'Refridgerate',
    date: 'NOV 06, 2023',
    time: '18:53',
    route: 'PPM',
    status: 'Active',
    pdidetails: {
      adultSignature: 'N',
      amountDue: '467.27 EUR',
      icod: 'N',
      cod: 'N',
      ddo: 'N',
      icodpackage: 'N',
      icodabsolvedPaid: 'Not Absolved/Not Paid',
      icodpaid: 'N',
    },
  },
  {
    trackingNumber: '1Z6568YY0139901065',
    type: 'CDI',
    reason: 'LEAVE AT',
    date: 'NOV 07, 2023',
    time: '05:37',
    route: 'PPM',
    status: 'Active',
    accessPoint1: {
      address: '',
    },
    accessPoint2: {
      address: '',
    },
    leaveAt: {
      leaveAt: 'Front Door',
      authorizeShipmentRelease: 'N',
      electronicDeliveryNotice: 'N',
    },
    leaveWithNeighbor: {
      consignee: 'TEST',
      address: '',
    },
  },
  {
    trackingNumber: '1Z0206YY2900111646',
    type: 'CDI',
    reason: 'LWN',
    date: 'NOV 06, 2023',
    time: '18:53',
    route: 'PPM',
    status: 'Active',
    accessPoint1: {
      address: '',
    },
    accessPoint2: {
      address: '',
    },
    leaveAt: {
      leaveAt: '',
      authorizeShipmentRelease: 'N',
      electronicDeliveryNotice: 'N',
    },
    leaveWithNeighbor: {
      consignee: 'TEST',
      address: '12912 FORK BALDWIN MD 21013',
    },
  },
];

export const MOCK_TABLE_CONSTS: InterceptIDO[] = [
  {
    trackingNumberId: '1111111111',
    typeId: Dropdown_Type.DCR,
    dateId: 'Jun 16, 2023',
    timeId: '00:00',
    routeId: '001',
    statusId: DEFAULT_STATUS[0].id,
  },
  {
    trackingNumberId: '2222222222',
    typeId: Dropdown_Type.UPR,
    dateId: 'Jan 02, 1900',
    timeId: '01:00',
    routeId: '002',
    statusId: DEFAULT_STATUS[0].id,
  },
  {
    trackingNumberId: '3333333333',
    typeId: Dropdown_Type.DCO,
    dateId: 'May 02, 2023',
    timeId: '03:00',
    routeId: null,
    statusId: DEFAULT_STATUS[1].id,
  },
  {
    trackingNumberId: '44444444444',
    typeId: Dropdown_Type.PDI_ICOD,
    dateId: 'Jan 04, 1900',
    timeId: '04:00',
    routeId: '004',
    statusId: DEFAULT_STATUS[1].id,
  },
  {
    trackingNumberId: '5555555555',
    typeId: Dropdown_Type.PDI,
    dateId: 'Jan 05, 1900',
    timeId: '05:00',
    routeId: '005',
    statusId: DEFAULT_STATUS[1].id,
  },
  {
    trackingNumberId: '6666666666',
    typeId: Dropdown_Type.CDI_LWN,
    dateId: 'Jan 05, 1900',
    timeId: '06:00',
    routeId: '006',
    statusId: DEFAULT_STATUS[1].id,
  },
  {
    trackingNumberId: '7777777777',
    typeId: Dropdown_Type.CDI_LEAVEAT,
    dateId: 'Jan 05, 1900',
    timeId: '07:00',
    routeId: '007',
    statusId: DEFAULT_STATUS[1].id,
  },
];
