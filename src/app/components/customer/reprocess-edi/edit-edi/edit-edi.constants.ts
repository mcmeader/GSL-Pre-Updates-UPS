import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.model';

export const CONST = {
  HEADER: $localize`Edit EDI`,
  EQUIPMENT_NUMBER: $localize`Equipment Number`,
  ORIGIN_SORT: $localize`Origin Sort`,
  DESTINATION_MNEMONIC: $localize`Destination Mnemonic`,
  DESTINATION_SORT: $localize`Destination Sort`,
  SUBMIT: $localize`Reprocess EDI`,
};

export const SORT_OPTIONS: IOption[] = [
  { label: $localize`S`, value: 'Sunrise - S' },
  { label: $localize`M`, value: 'Morning - M' },
  { label: $localize`D`, value: 'Day - D' },
  { label: $localize`T`, value: 'Twilight - T' },
  { label: $localize`N`, value: 'Night - N' },
  { label: $localize`P`, value: 'Preload - P' },
  { label: $localize`L`, value: 'Local - L' },
  { label: $localize`A`, value: 'Afternoon - A' },
];
