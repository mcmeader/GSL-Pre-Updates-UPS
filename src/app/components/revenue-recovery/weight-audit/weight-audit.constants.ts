import { Items } from 'src/app/core/models/common/items.model';

export enum ColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SORT_DATE = 'sortDate',
  SORT_CODE = 'sortCode',
  WEIGHT = 'weight',
  UOW_TYPE = 'uowtype',
}

export enum UowType {
  PALLET = 'Pallet',
  PACKAGE = 'Package',
}

export const CONST = {
  HEADER: $localize`Weight Audit`,
  SELECT_DATE: $localize`Select Date`,
  PALLET: $localize`Pallet`,
  SUBMIT: $localize`Submit`,
  WEIGHT: $localize`Weight`,
  INVALID_WEIGHT: $localize`Invalid Weight`,
  WARNING_MODAL: {
    HEADER: $localize`Warning `,
    CONFIRM_BUTTON: $localize`Yes`,
    REJECT_BUTTON: $localize`No`,
  },
};

export const ColumnText = {
  TRACKING_NUMBER: $localize`Tracking Numbers`,
  SORT_DATE: $localize`Sort Date`,
  SORT_CODE: $localize`Sort Code`,
  WEIGHT_LB: $localize`Weight (%unit)`,
  UOW_TYPE: $localize`UOW Type`,
};

export const EXCEL_FILE_NAME = $localize`weight-audit`;

export type WeightAudit = {
  trackingNumber: string;
  sortDate: string;
  sortCode: string;
  weight: number;
  uowType: string;
};

export const SORT_OPTIONS: Items[] = [
  { id: 'D1', selected: true },
  { id: 'D3', selected: true },
  { id: 'D9', selected: true },
  { id: 'L1', selected: true },
  { id: 'P1', selected: true },
  { id: 'P4', selected: true },
  { id: 'P7', selected: true },
  { id: 'S1', selected: true },
  { id: 'S7', selected: true },
];

export const SORT_OPTION_LIST = [...SORT_OPTIONS].map((item) => {
  return {
    label: item.id,
    value: item.id,
  };
});

export const MOCK_TABLE_CONSTS: WeightAudit[] = [
  {
    trackingNumber: '1Z937254729',
    sortDate: 'May 2, 2023',
    sortCode: 'L1',
    weight: 368,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z1212121212',
    sortDate: 'May 8, 2023',
    sortCode: 'L1',
    weight: 106,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z943637192',
    sortDate: 'May 3, 2023',
    sortCode: 'D1',
    weight: 426,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z1212121212',
    sortDate: 'May 6, 2023',
    sortCode: 'D3',
    weight: 409,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z987654321',
    sortDate: 'May 6, 2023',
    sortCode: 'D9',
    weight: 812,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z123456789',
    sortDate: 'May 8, 2023',
    sortCode: 'D9',
    weight: 40,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z343434719',
    sortDate: 'May 6, 2023',
    sortCode: 'P1',
    weight: 186,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z937254729',
    sortDate: 'May 10, 2023',
    sortCode: 'P4',
    weight: 926,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z943637192',
    sortDate: 'May 2, 2023',
    sortCode: 'P4',
    weight: 200,
    uowType: UowType.PALLET,
  },
  {
    trackingNumber: '1Z343434719',
    sortDate: 'May 9, 2023',
    sortCode: 'P7',
    weight: 446,
    uowType: UowType.PALLET,
  },
];
