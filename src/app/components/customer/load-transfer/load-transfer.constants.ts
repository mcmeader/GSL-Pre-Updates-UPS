import { Items } from 'src/app/core/models/common/items.model';
import {
  LoadTransfer,
  LoadTransferData,
  LoadTransferResponse,
  ProcessLoadTransferResponse,
} from 'src/app/core/models/customer/load-transfer.model';
import { IOption } from '../../shared/form/components/form-select/form-select.model';
import { ColumnConfig } from '../../shared/table/components/table/types';

export const CONST = {
  HEADER: $localize`Load Transfer`,
  SELECT_DATE: $localize`Select Date`,
  SORT_CODE: $localize`Sort Code`,
  SELECT: $localize`Select`,
  SORT_DATE: $localize`Sort Date`,
  SUBMIT: $localize`Submit`,
};

export enum ColumnIds {
  EQUIPMENT_NUMBER = 'equipmentNumber',
  EQUIPMENT_TYPE = 'equipmentType',
  LOAD_KEY = 'loadKey',
  PARENT_ULD = 'parentUld',
  ACTION = 'action',
}

export const ColumnText = {
  EQUIPMENT_NUMBER: $localize`Equipment Number`,
  EQUIPMENT_TYPE: $localize`Equipment Type`,
  LOAD_KEY: $localize`Load Key`,
  PARENT_ULD: $localize`Parent ULD`,
  ACTION: $localize`Action`.toUpperCase(),
};

export const SORT_OPTIONS: IOption[] = [
  {
    label: $localize`Sunrise - S`,
    value: 'S',
  },
  {
    label: $localize`Morning - M`,
    value: 'M',
  },
  {
    label: $localize`Day - D`,
    value: 'D',
  },
  {
    label: $localize`Twilight - T`,
    value: 'T',
  },
  {
    label: $localize`Night - N`,
    value: 'N',
  },
  {
    label: $localize`Preload - P`,
    value: 'P',
  },
  {
    label: $localize`Local - L`,
    value: 'L',
  },
  {
    label: $localize`Afternoon - A`,
    value: 'A',
  },
];

export const COLUMN_CONFIG: ColumnConfig[] = [
  {
    key: ColumnIds.EQUIPMENT_NUMBER,
    title: ColumnText.EQUIPMENT_NUMBER,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.EQUIPMENT_TYPE,
    title: ColumnText.EQUIPMENT_TYPE,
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
    key: ColumnIds.PARENT_ULD,
    title: ColumnText.PARENT_ULD,
    isUpperCase: true,
    hasCustomHeader: true,
  },
  {
    key: ColumnIds.ACTION,
    title: ColumnText.ACTION,
    isUpperCase: true,
    hasRender: true,
  },
];

export const MOCK_TABLE_CONST: LoadTransfer[] = [
  {
    equipmentNumber: 'B7040S92WQ0',
    equipmentType: 'Air Container',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/11',
    originSort: 'Twilight - T',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'sunrise',
    serviceLevel: 'GND',
    id: 21,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Aircraft Belly',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/02/03',
    originSort: 'Day - D',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'morning',
    serviceLevel: 'GND',
    id: 20,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Trailer',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/10',
    originSort: 'Sunrise - S',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'day',
    serviceLevel: 'GND',
    id: 19,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Air Container',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/09/10',
    originSort: 'Day - D',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'twilight',
    serviceLevel: 'GND',
    id: 18,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Aircraft Belly',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/14',
    originSort: 'Night - N',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'preload',
    serviceLevel: 'GND',
    id: 17,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Package Car',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/15',
    originSort: 'Preload - P',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'night',
    serviceLevel: 'GND',
    id: 16,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Bag',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/16',
    originSort: 'Local - L',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'local',
    serviceLevel: 'GND',
    id: 15,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Aircraft Belly',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/16',
    originSort: 'Local - L',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'afternoon',
    serviceLevel: 'GND',
    id: 14,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Package Car',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/18',
    originSort: 'Afternoon - A',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'afternoon',
    serviceLevel: 'GND',
    id: 12,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Air Container',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/09/24',
    originSort: 'Afternoon - A',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'twilight',
    serviceLevel: 'GND',
    id: 13,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Trailer',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/10/22',
    originSort: 'Afternoon - A',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'twilight',
    serviceLevel: 'GND',
    id: 1,
    fromSciLoadsTable: false,
  },
  {
    equipmentNumber: 'UPSTEST1',
    equipmentType: 'Aircraft Belly',
    loadKey: 'US 1429 N GND',
    parentUld: 'UPST180882',
    sortDate: '2024/02/03',
    originSort: 'Night - N',
    equipmentNumberSecond: 'UPS121239812',
    destCountry: 'US',
    destSlic: '7765',
    destSort: 'sunrise',
    serviceLevel: 'GND',
    id: 11,
    fromSciLoadsTable: false,
  },
];

export const MOCK_LOAD_TRANSFER_DATA: LoadTransferData[] = [
  {
    data: {
      readonlyFields: {
        sortDate: '2024-12-17',
        loadName: 'US 3459 A 1DA',
        id: 1558613734,
      },
      uldTransferFields: {
        newEquipNumber: 'UPST478478',
        newEquipType: 'T',
      },
      loadTransferFields: {
        destinationCountry: 'US',
        destinationSlic: '3459',
        destinationSort: 'A',
        serviceLevel: '1DA',
      },
    },
    fromSciLoadsTable: false,
    parentLoad: 'null',
  },
  {
    data: {
      readonlyFields: {
        sortDate: '2024-12-17',
        loadName: 'US 3459 A 2DA',
        id: 1559587706,
      },
      uldTransferFields: {
        newEquipNumber: 'UPST554433',
        newEquipType: 'T',
      },
      loadTransferFields: {
        destinationCountry: 'US',
        destinationSlic: '3459',
        destinationSort: 'A',
        serviceLevel: '2DA',
      },
    },
    fromSciLoadsTable: false,
    parentLoad: 'null',
  },
  {
    data: {
      readonlyFields: {
        sortDate: '2024-12-17',
        loadName: 'US 3459 A 1DA',
        id: 1559542516,
      },
      uldTransferFields: {
        newEquipNumber: 'UPST556677',
        newEquipType: 'T',
      },
      loadTransferFields: {
        destinationCountry: 'US',
        destinationSlic: '3459',
        destinationSort: 'A',
        serviceLevel: '1DA',
      },
    },
    fromSciLoadsTable: false,
    parentLoad: 'null',
  },
];

export const MOCK_GET_TRANSFER_LOAD_RESPONSE: LoadTransferResponse = {
  code: 200,
  status: 'success',
  deviceStatus: 'Active',
  response: {
    loads: MOCK_LOAD_TRANSFER_DATA,
  },
};

export const MOCK_PROCESS_TRANSFER_LOAD_RESPONSE: ProcessLoadTransferResponse =
  {
    code: 200,
    status: 'success',
    deviceStatus: 'Active',
    response: 'Successfully Updated Load',
  };

export const EQUIPMENT_TYPE_OPTIONS: Items[] = [
  { id: 'C', label: 'Air Container', selected: true },
  { id: 'T', label: 'Trailer', selected: true },
  { id: 'BE', label: 'Aircraft Belly', selected: true },
  { id: 'PC', label: 'Package Car', selected: true },
  { id: 'CG', label: 'Cage', selected: true },
  { id: 'B', label: 'Bag', selected: true },
];
