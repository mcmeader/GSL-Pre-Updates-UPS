import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.model';

export const CONST = {
  HEADER: $localize`Transfer ULD`,
  SORT_DATE: $localize`Sort Date`,
  EQUIPMENT_NUMBER: $localize`Equipment Number`,
  LOAD_NAME: $localize`Load Name`,
  ORIGIN_SORT: $localize`Origin Sort`,
  EQUIPMENT_TYPE: $localize`Equipment Type`,
  DEST_COUNTRY: $localize`Destination Country`,
  DESTINATION_CC: $localize`Destination CC`,
  DESTINATION_SLIC: $localize`Destination SLIC`,
  DESTINATION_SORT: $localize`Destination Sort`,
  SERVICE_LEVEL: $localize`Service Level`,
  SUBMIT: $localize`Submit`,
};

export const EQUIPMENT_TYPE_OPTIONS: IOption[] = [
  { label: $localize`Air Container`, value: 'C' },
  { label: $localize`Trailer`, value: 'T' },
  { label: $localize`Aircraft Belly`, value: 'BE' },
  { label: $localize`Package Car`, value: 'PC' },
  { label: $localize`Cage`, value: 'CG' },
  { label: $localize`Bag`, value: 'B' },
];

export const SORT_OPTIONS: IOption[] = [
  { label: $localize`Sunrise - S`, value: 'S' },
  { label: $localize`Morning - M`, value: 'M' },
  { label: $localize`Day - D`, value: 'D' },
  { label: $localize`Twilight - T`, value: 'T' },
  { label: $localize`Night - N`, value: 'N' },
  { label: $localize`Preload - P`, value: 'P' },
  { label: $localize`Local - L`, value: 'L' },
  { label: $localize`Afternoon - A`, value: 'A' },
];

export const SERVICE_LEVEL_OPTIONS: IOption[] = [
  { label: $localize`1DA`, value: '1DA' },
  { label: $localize`2DA`, value: '2DA' },
  { label: $localize`3DS`, value: '3DS' },
  { label: $localize`EAM`, value: 'EAM' },
  { label: $localize`GND`, value: 'GND' },
];
