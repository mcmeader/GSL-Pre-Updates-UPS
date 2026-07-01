import { RecentScans } from 'src/app/core/models/exceptions/exceptions-building-scan.model';

export const BUILDING_SCAN_LABEL = {
  HEADER: $localize`Building Scan`,
  ADD_BUILDING_SCAN: $localize`Add Building Scan`,
  SCAN_TYPE: $localize`Scan Type`,
  PLACEHOLDER: $localize`Select Scan Type`,
  CLEAR: $localize`Clear`,
  SUBMIT: $localize`Submit`,
  ROUTE: $localize`Route`,
  ENTER_ROUTE: $localize`Enter Route Id`,
  TRACKING_NUMBER: $localize`Tracking Number`,
  ENTER_TRACKING_NUMBER: $localize`Enter Tracking Number(s)`,
  SEPERATE_WITH_COMMAS: $localize`Separate Multiple Tracking Numbers With Commas`,
  RECENT_SCANS: $localize`Recent Scans`,
  DATE: $localize`Date`,
  TIME: $localize`Time`,
  LOAD_DATE: $localize`Load Date`,
  DATE_PLACEHOLDER: $localize`MM / DD / YYYY`,
  DETAIL: $localize`Detail(s)`,
  DETAIL_PLACEHOLDER: $localize`Enter Detail`,
  FUTURE_DATE: $localize`Future Date`,
  MODAL: {
    HEADER: $localize`Clear?`,
    BODY: $localize`Your changes will not be saved.`,
    CONFIRM_BUTTON: $localize`Yes`,
    REJECT_BUTTON: 'No',
  },
};
export enum ColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SCAN_TYPE = 'scanType',
  DATE = 'date',
  TIME = 'time',
  ROUTE = 'route',
}
export const ColumnText = {
  TRACKING_NUMBER: $localize`Tracking Number`.toUpperCase(),
  SCAN_TYPE: $localize`Scan Type`.toUpperCase(),
  DATE: $localize`Date`.toUpperCase(),
  TIME: $localize`Time`.toUpperCase(),
  ROUTE: $localize`Route`.toUpperCase(),
};
export const ScanTypes = {
  DESTINATION: 'DEST SCAN',
  DRIVER_LOAD: 'DRIVER LOAD',
  FUTURE_DAY: 'FUTURE DAY DELIVERY',
};
export const SCAN_TYPE_OPTIONS = [
  {
    label: 'DEST SCAN',
    value: ScanTypes.DESTINATION,
  },
  {
    label: 'DRIVER LOAD',
    value: ScanTypes.DRIVER_LOAD,
  },
  {
    label: 'FUTURE DAY DELIVERY',
    value: ScanTypes.FUTURE_DAY,
  },
];
export const MOCK_TABLE_DATA: RecentScans[] = [
  {
    trackingNumber: '1Z8320939893893289938',
    scanType: 'Destination',
    scanDate: '2/11/12',
    scanTime: '12:40',
    loop: '',
  },
  {
    trackingNumber: '1Z9320939893893289939',
    scanType: 'Future Day Delivery',
    scanDate: '12/10/13',
    scanTime: '09:20',
    loop: '',
  },
  {
    trackingNumber: '1ZA32093989389328993C',
    scanType: 'Driver Load',
    scanDate: '8/30/14',
    scanTime: '09:20',
    loop: '210',
  },
  {
    trackingNumber: '1Z1320939893893289931',
    scanType: 'Destination',
    scanDate: '9/18/16',
    scanTime: '13:25',
    loop: '',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Destination',
    scanDate: '7/11/19',
    scanTime: '14:50',
    loop: '',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Future Day Delivery',
    scanDate: '12/4/17',
    scanTime: '12:20',
    loop: '',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Destination',
    scanDate: '7/18/17',
    scanTime: '14:40',
    loop: '',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Future Day Delivery',
    scanDate: '5/19/12',
    scanTime: '14:45',
    loop: '',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Destination',
    scanDate: '1/15/12',
    scanTime: '16:50',
    loop: '',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Driver Load',
    scanDate: '9/23/16',
    scanTime: '13:35',
    loop: '218',
  },
  {
    trackingNumber: '1Z2320939893893289932',
    scanType: 'Destination',
    scanDate: '10/28/12',
    scanTime: '16:35',
    loop: '',
  },
];
