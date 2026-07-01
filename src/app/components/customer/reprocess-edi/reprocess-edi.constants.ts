import { Items } from 'src/app/core/models/common/items.model';
import {
  EditReprocessEDIResponse,
  GetEdiResponse,
  ReprocessEDI,
} from 'src/app/core/models/customer/edi.model';
import { ColumnConfig } from '../../shared/table/components/table/types';

export const CONST = {
  HEADER: $localize`Reprocess EDI`,
};

export enum ColumnIds {
  PROCESSING_TIME = 'processingTime',
  EQUIPMENT_NUMBER = 'equipmentNumber',
  ORIGIN_SORT = 'originSort',
  DESTINATION_MNEMONIC = 'destinationMnemonic',
  DESTINATION_SORT = 'destinationSort',
  ERROR = 'error',
  ACTION = 'action',
}

export const ColumnText = {
  PROCESSING_TIME: $localize`Processing Time`,
  EQUIPMENT_NUMBER: $localize`Equipment Number`,
  ORIGIN_SORT: $localize`Origin Sort`,
  DESTINATION_MNEMONIC: $localize`Destination Mnemonic`,
  DESTINATION_SORT: $localize`Destination Sort`,
  ERROR: $localize`Error`,
  ACTION: $localize`Actions`.toUpperCase(),
};

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: ColumnIds.PROCESSING_TIME,
    title: ColumnText.PROCESSING_TIME,
    isUpperCase: true,
  },
  {
    key: ColumnIds.EQUIPMENT_NUMBER,
    title: ColumnText.EQUIPMENT_NUMBER,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.ORIGIN_SORT,
    title: ColumnText.ORIGIN_SORT,
    isUpperCase: true,
    hasCustomHeader: true,
    hasRender: true,
  },
  {
    key: ColumnIds.DESTINATION_MNEMONIC,
    title: ColumnText.DESTINATION_MNEMONIC,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.DESTINATION_SORT,
    title: ColumnText.DESTINATION_SORT,
    isUpperCase: true,
    hasCustomHeader: true,
    hasRender: true,
  },
  {
    key: ColumnIds.ERROR,
    title: ColumnText.ERROR,
    isUpperCase: true,
  },
  {
    key: ColumnIds.ACTION,
    title: ColumnText.ACTION,
    isUpperCase: true,
    hasRender: true,
  },
];

export const SORT_OPTIONS: Items[] = [
  { id: 'S', selected: true },
  { id: 'M', selected: true },
  { id: 'D', selected: true },
  { id: 'T', selected: true },
  { id: 'N', selected: true },
  { id: 'P', selected: true },
  { id: 'L', selected: true },
  { id: 'A', selected: true },
];
export enum SORTS_TYPE {
  SUNRISE = 'S',
  MORNING = 'M',
  DAY = 'D',
  TWILIGHT = 'T',
  NIGHT = 'N',
  PRELOAD = 'P',
  LOCAL = 'L',
  AFTERNOON = 'A',
}

export const MOCK_TABLE_CONST: ReprocessEDI[] = [
  {
    processingTime: '12:34',
    equipmentNumber: 'NA',
    originSort: 'Twilight - T',
    destinationMnemonic: '1439',
    destinationSort: 'Twilight - T',
    error: '<error>',
    id: 10,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '01:11',
    equipmentNumber: '123456789',
    originSort: 'Preload - P',
    destinationMnemonic: '1439',
    destinationSort: 'Preload - P',
    error: '<error>',
    id: 11,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '02:03',
    equipmentNumber: '43456789',
    originSort: 'Afternoon - A',
    destinationMnemonic: '2439',
    destinationSort: 'Night - N',
    error: '<error>',
    id: 12,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '00:36',
    equipmentNumber: '654456789',
    originSort: 'Sunrise - S',
    destinationMnemonic: '1239',
    destinationSort: 'Preload - P',
    error: '<error>',
    id: 13,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '01:11',
    equipmentNumber: '123456789',
    originSort: 'Morning - M',
    destinationMnemonic: '1439',
    destinationSort: 'Preload - P',
    error: '<error>',
    id: 14,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '02:45',
    equipmentNumber: '633456789',
    originSort: 'Twilight - T',
    destinationMnemonic: '2339',
    destinationSort: 'Night - N',
    error: '<error>',
    id: 15,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '07:12',
    equipmentNumber: '123456789',
    originSort: 'Morning - M',
    destinationMnemonic: '1439',
    destinationSort: 'Local - L',
    error: '<error>',
    id: 16,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '00:12',
    equipmentNumber: '343456789',
    originSort: 'Local - L',
    destinationMnemonic: '6439',
    destinationSort: 'Preload - P',
    error: '<error>',
    id: 17,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '06:47',
    equipmentNumber: '65456789',
    originSort: 'Day - D',
    destinationMnemonic: '1439',
    destinationSort: 'Sunrise - S',
    error: '<error>',
    id: 1,
    scanMsgTxt: 'test',
  },
  {
    processingTime: '00:05',
    equipmentNumber: '123456789',
    originSort: 'Sunrise - S',
    destinationMnemonic: '3239',
    destinationSort: 'Morning - M',
    error: '<error>',
    id: 2,
    scanMsgTxt: 'test',
  },
];

export const MOCK_GET_EDI_RESPONSE: GetEdiResponse = {
  code: 200,
  status: 'success',
  response: {
    reprocessEDIs: MOCK_TABLE_CONST,
  },
};

export const MOCK_EDIT_EDI_RESPONSE: EditReprocessEDIResponse = {
  code: 200,
  status: 'success',
  response: 'Success',
};
