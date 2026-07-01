import { Items } from 'src/app/core/models/common/items.model';
import { ColumnConfig } from '../../shared/table/components/table/types';

export const CONST = {
  HEADER: $localize`Reprocess CVIS`,
  SELECT_DATE: $localize`Select Date`,
  CLOSE_DATE: $localize`Close Date`,
  CLOSE_TIME: $localize`Close Time`,
  PERCENT_FULL: $localize`Percent Full`,
  SUBMIT: $localize`Submit`,
  SEARCH: $localize`Search`,
};

export enum ColumnIds {
  ULD_NUMBER = 'uldNumber',
  ULD_TYPE = 'uldType',
  SEAL_NUMBER = 'sealNumber',
  LOAD_KEY = 'loadKey',
  LOAD_CHART = 'loadChart',
  MOVEMENT = 'movement',
  ULD_LOOSE_COUNT = 'uldLooseCount',
  LOAD_CREATE_DATE = 'loadCreateDate',
  ORIGIN_SORT = 'originSort',
}

export const ColumnText = {
  ULD_NUMBER: $localize`ULD NUMBER`,
  ULD_TYPE: $localize`ULD Type`,
  SEAL_NUMBER: $localize`Seal Number`,
  LOAD_KEY: $localize`Load Key`,
  LOAD_CHART: $localize`Load Chart`,
  MOVEMENT: $localize`Movement`,
  ULD_LOOSE_COUNT: $localize`ULD/Loose Count`,
  LOAD_CREATE_DATE: $localize`Load Create Date`,
  ORIGIN_SORT: $localize`Origin Sort`,
};

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: ColumnIds.ULD_NUMBER,
    title: ColumnText.ULD_NUMBER,
    isUpperCase: true,
    hasCustomHeader: true,
    hasRender: true,
  },
  {
    key: ColumnIds.ULD_TYPE,
    title: ColumnText.ULD_TYPE,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.SEAL_NUMBER,
    title: ColumnText.SEAL_NUMBER,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.LOAD_KEY,
    title: ColumnText.LOAD_KEY,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.LOAD_CHART,
    title: ColumnText.LOAD_CHART,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.MOVEMENT,
    title: ColumnText.MOVEMENT,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.ULD_LOOSE_COUNT,
    title: ColumnText.ULD_LOOSE_COUNT,
    isUpperCase: true,
  },
  {
    key: ColumnIds.LOAD_CREATE_DATE,
    title: ColumnText.LOAD_CREATE_DATE,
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
];

export const SORT_OPTIONS: Items[] = [
  { id: 'Sunrise - S', selected: true },
  { id: 'Morning - M', selected: true },
  { id: 'Day - D', selected: true },
  { id: 'Twilight - T', selected: true },
  { id: 'Night - N', selected: true },
  { id: 'Preload - P', selected: true },
  { id: 'Local - L', selected: true },
  { id: 'Afternoon - A', selected: true },
];
export enum SORTS_TYPE {
  SUNRISE = 'Sunrise - S',
  MORNING = 'Morning - M',
  DAY = 'Day - D',
  TWILIGHT = 'Twilight - T',
  NIGHT = 'Night - N',
  PRELOAD = 'Preload - P',
  LOCAL = 'Local - L',
  AFTERNOON = 'Afternoon - A',
}
export type ReProcessCVIS = {
  uldNumber: string;
  uldType: string;
  sealNumber: string;
  loadKey: string;
  loadChart: string;
  movement: string;
  uldLooseCount: string;
  loadCreateDate: string;
  originSort: string;
};

export const MOCK_TABLE_CONST: ReProcessCVIS[] = [
  {
    uldNumber: 'UPST720231',
    uldType: 'T',
    sealNumber: '123456',
    loadKey: 'GB',
    loadChart: '162',
    movement: 'NOTEMA1',
    uldLooseCount: '245',
    loadCreateDate: 'July 11, 2024',
    originSort: 'Night - N',
  },
  {
    uldNumber: 'UPST720232',
    uldType: 'T',
    sealNumber: '34556',
    loadKey: 'LU',
    loadChart: '234',
    movement: 'NOTEMA2',
    uldLooseCount: '123',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Sunrise - S',
  },
  {
    uldNumber: 'UPST720244',
    uldType: 'T',
    sealNumber: '783744',
    loadKey: 'DE',
    loadChart: '783',
    movement: 'NOTEMA1',
    uldLooseCount: '563',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Morning - M',
  },
  {
    uldNumber: 'UPST720654',
    uldType: 'T',
    sealNumber: '354646',
    loadKey: 'GB',
    loadChart: '354',
    movement: 'NOTEMA1',
    uldLooseCount: '873',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Day - D',
  },
  {
    uldNumber: 'UPST720456',
    uldType: 'T',
    sealNumber: '899292',
    loadKey: 'GB',
    loadChart: '536',
    movement: 'NOTEMA1',
    uldLooseCount: '234',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Twilight - T',
  },
  {
    uldNumber: 'UPST720321',
    uldType: 'T',
    sealNumber: '89933',
    loadKey: 'LU',
    loadChart: '234',
    movement: 'NOTEMA1',
    uldLooseCount: '763',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Preload - P',
  },
  {
    uldNumber: 'UPST720453',
    uldType: 'T',
    sealNumber: '89322',
    loadKey: 'DE',
    loadChart: '635',
    movement: 'NOTEMA1',
    uldLooseCount: '126',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Local - L',
  },
  {
    uldNumber: 'UPST720654',
    uldType: 'T',
    sealNumber: '67722',
    loadKey: 'GB',
    loadChart: '546',
    movement: 'NOTEMA1',
    uldLooseCount: '433',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Afternoon - A',
  },
  {
    uldNumber: 'UPST720345',
    uldType: 'T',
    sealNumber: '982626',
    loadKey: 'GB',
    loadChart: '543',
    movement: 'NOTEMA1',
    uldLooseCount: '234',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Morning - M',
  },
  {
    uldNumber: 'UPST720689',
    uldType: 'T',
    sealNumber: '987363',
    loadKey: 'LU',
    loadChart: '653',
    movement: 'NOTEMA1',
    uldLooseCount: '323',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Day - D',
  },
  {
    uldNumber: 'UPST720326',
    uldType: 'T',
    sealNumber: '873388',
    loadKey: 'LU',
    loadChart: '873',
    movement: 'NOTEMA1',
    uldLooseCount: '245',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Preload - P',
  },
  {
    uldNumber: 'UPST720431',
    uldType: 'T',
    sealNumber: '9826267',
    loadKey: 'DE',
    loadChart: '672',
    movement: 'NOTEMA1',
    uldLooseCount: '123',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Sunrise - S',
  },
  {
    uldNumber: 'UPST720253',
    uldType: 'T',
    sealNumber: '89299',
    loadKey: 'GB',
    loadChart: '677',
    movement: 'NOTEMA1',
    uldLooseCount: '988',
    loadCreateDate: 'August 8, 2020',
    originSort: 'Night - N',
  },
];
