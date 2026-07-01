import { ColumnConfig } from '../../shared/table/components/table/types';

export const CONSTS = {
  HEADER: $localize`Enhanced Inbound Scan`,
  COMPLETED: $localize`Complete`,
};

export const ColumnText = {
  TRACKING_NUMBER: $localize`Tracking Number`,
  SORT_DATE: $localize`Sort Date`,
  SORT_CODE: $localize`Sort Code`,
  STATUS: $localize`Status`,
  REASON: $localize`Reason`,
  FLEX: $localize`Flex`,
  ODC_STATUS: $localize`ODC Status`,
  ODC_REASON: $localize`ODC Reason`,
  ODC_REASON_DESCRIPTION: $localize`ODC REASON Description`,
  RESOLUTION: $localize`Resolution`,
  RESOLUTION_DESCRIPTION: $localize`Resolution Description`,
  COMPLETED_BY: $localize`Completed By`,
  ACTION: $localize`Action`.toUpperCase(),
};
export enum ColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SORT_DATE = 'sortDate',
  SORT_CODE = 'sortCode',
  STATUS = 'status',
  REASON = 'reason',
  FLEX = 'flex',
  ODC_STATUS = 'odcStatus',
  ODC_REASON = 'odcReason',
  ODC_REASON_DESCRIPTION = 'odcReasonDescription',
  RESOLUTION = 'resolution',
  RESOLUTION_DESCRIPTION = 'resolutionDescription',
  COMPLETED_BY = 'completedBy',
  ACTION = 'action',
}

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: ColumnIds.TRACKING_NUMBER,
    title: ColumnText.TRACKING_NUMBER,
    isUpperCase: true,
    hasRowSpan: true,
    headerClass: 'tracking-column-header',
  },
  {
    key: ColumnIds.SORT_DATE,
    title: ColumnText.SORT_DATE,
    isUpperCase: true,
    headerClass: 'sort-date-column-header',
  },
  {
    key: ColumnIds.SORT_CODE,
    title: ColumnText.SORT_CODE,
    isUpperCase: true,
  },
  {
    key: ColumnIds.STATUS,
    title: ColumnText.STATUS,
    isUpperCase: true,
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
    key: ColumnIds.ODC_STATUS,
    title: ColumnText.ODC_STATUS,
    isUpperCase: true,
  },
  {
    key: ColumnIds.ODC_REASON,
    title: ColumnText.ODC_REASON,
    isUpperCase: true,
  },
  {
    key: ColumnIds.ODC_REASON_DESCRIPTION,
    title: ColumnText.ODC_REASON_DESCRIPTION,
    isUpperCase: true,
  },
  {
    key: ColumnIds.RESOLUTION,
    title: ColumnText.RESOLUTION,
    isUpperCase: true,
  },
  {
    key: ColumnIds.RESOLUTION_DESCRIPTION,
    title: ColumnText.RESOLUTION_DESCRIPTION,
    isUpperCase: true,
  },
  {
    key: ColumnIds.COMPLETED_BY,
    title: ColumnText.COMPLETED_BY,
    isUpperCase: true,
  },
  {
    key: ColumnIds.ACTION,
    title: ColumnText.ACTION,
    isUpperCase: true,
    hasRender: true,
    headerClass: 'action-column-header',
  },
];

export type EnhancedInboundScan = {
  trackingNumber: string;
  sortDate: string;
  sortCode: string;
  status: string;
  reason: string;
  flex: string;
  odcStatus: string;
  odcReason: string;
  odcReasonDescription: string;
  resolution: string;
  resolutionDescription: string;
  completedBy: string;
  rowspan?: number;
  isHidden?: boolean;
  col1: string;
  col2: string;
  col3: string;
  flexTestRequired: boolean;
  completed: boolean;
  acasHold: boolean;
  showButton: boolean;
  trackingNumUpdateReq: boolean;
  index: number;
};
export type PlainObject = Record<string, unknown>;

export const MOCK_TABLE_CONSTS: EnhancedInboundScan[] = [
  {
    sortDate: '2024-12-09',
    sortCode: 'D1',
    trackingNumber: '1Z9E6EMU0516755964',
    status: 'INTL INTERCEPT',
    reason: 'LG',
    flex: '',
    col1: '06',
    col2: 'LG',
    col3: 'APPLY NEW TRACKING # TO PACKAGE',
    flexTestRequired: false,
    completed: false,
    acasHold: false,
    showButton: true,
    trackingNumUpdateReq: false,
    odcStatus: '06',
    odcReason: 'LG',
    odcReasonDescription: 'APPLY NEW TRACKING # TO PACKAGE',
    index: 0,
    completedBy: '',
    resolution: '',
    resolutionDescription: '',
    isHidden: false,
  },
  {
    sortDate: '2024-12-09',
    sortCode: 'D1',
    trackingNumber: '1Z9E6EMU0516755964',
    status: 'INTL INTERCEPT',
    reason: 'LG',
    flex: '',
    col1: '06',
    col2: 'LG',
    col3: 'APPLY NEW TRACKING # TO PACKAGE',
    flexTestRequired: false,
    completed: false,
    acasHold: false,
    showButton: false,
    trackingNumUpdateReq: true,
    odcStatus: '06',
    odcReason: 'LG',
    odcReasonDescription: 'APPLY NEW TRACKING # TO PACKAGE',
    index: 0,
    completedBy: '',
    resolution: '',
    resolutionDescription: '',
    isHidden: false,
  },
  {
    sortDate: '2024-12-09',
    sortCode: 'D1',
    trackingNumber: '1Z9E6EMU0516755964',
    status: 'INTL INTERCEPT',
    reason: 'LG',
    flex: '',
    col1: '06',
    col2: 'LG',
    col3: 'APPLY NEW TRACKING # TO PACKAGE',
    flexTestRequired: true,
    completed: false,
    acasHold: false,
    showButton: false,
    trackingNumUpdateReq: false,
    odcStatus: '06',
    odcReason: 'LG',
    odcReasonDescription: 'APPLY NEW TRACKING # TO PACKAGE',
    index: 0,
    completedBy: '',
    resolution: '',
    resolutionDescription: '',
    isHidden: false,
  },
];
