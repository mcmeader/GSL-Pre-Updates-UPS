import { Screens } from '@enums/role-permissions.enum';
import type { ColumnConfig } from '@table-components/table/table.model';

export const CONSTS = {
  HEADER: $localize`Inbound Scan`,
  SCREEN_TYPE: Screens.INBOUND_SCAN,
};

export enum ColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SORT_DATE = 'sortDate',
  SORT_CODE = 'sortCode',
  REASON = 'reason',
  FLEX = 'flex',
  STATUS = 'status',
}

export const ColumnText = {
  TRACKING_NUMBER: $localize`Tracking Number`,
  SORT_DATE: $localize`Sort Date`,
  SORT_CODE: $localize`Sort Code`,
  REASON: $localize`Reason`,
  FLEX: $localize`Flex`,
  STATUS: $localize`Status`,
};

export type InboundScan = {
  trackingNumber: string;
  sortDate: string;
  sortCode: string;
  status: string;
  reason: string;
  flex: string;
};

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: ColumnIds.TRACKING_NUMBER,
    title: ColumnText.TRACKING_NUMBER,
    isUpperCase: true,
    hasCustomHeader: true,
    hasRowSpan: true,
    hasRender: true,
  },
  {
    key: ColumnIds.SORT_DATE,
    title: ColumnText.SORT_DATE,
    isUpperCase: true,
    hasCustomHeader: true,
    hasRender: true,
  },
  {
    key: ColumnIds.SORT_CODE,
    title: ColumnText.SORT_CODE,
    isUpperCase: true,
    hasCustomHeader: true,
  },

  {
    key: ColumnIds.REASON,
    title: ColumnText.REASON,
    isUpperCase: true,
  },
  {
    key: ColumnIds.FLEX,
    title: ColumnText.FLEX,
    isUpperCase: true,
  },
  {
    key: ColumnIds.STATUS,
    title: ColumnText.STATUS,
    isUpperCase: true,
  },
];

export const MOCK_TABLE_CONSTS: InboundScan[] = [
  {
    sortDate: '2024-12-11',
    sortCode: 'L1',
    trackingNumber: '1ZAO5UCF2775687285',
    status: 'HOLD',
    reason: 'LP',
    flex: ' T1',
  },
  {
    sortDate: '2024-12-11',
    sortCode: 'L1',
    trackingNumber: '1ZERERID1444655868',
    status: 'HOLD/INTL INTERCEPT',
    reason: 'HX',
    flex: ' T1',
  },
  {
    sortDate: '2024-12-11',
    sortCode: 'L1',
    trackingNumber: '1ZERERID1444655868',
    status: 'HOLD/INTL INTERCEPT',
    reason: 'LP',
    flex: ' T1',
  },
];
