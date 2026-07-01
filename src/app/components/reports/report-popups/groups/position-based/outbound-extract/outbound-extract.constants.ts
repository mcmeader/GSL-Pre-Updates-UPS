export const OUTBOUND_EXTRACT = {
  HEADER: $localize`Outbound Extract`,
  SORT_DATE: $localize`Sort Date`,
  SORT_CODE: $localize`Sort Code`,
  EXTRACT_TYPE: $localize`Extract Type`,
};

export const REPORT_NAME = $localize`outbound`;
export const EXTRACT_TYPES = [
  {
    label: $localize`OPSYS Outbound All`,
    value: 'OPSYS Outbound All',
  },
  {
    label: $localize`OPSYS Domestic Outbound `,
    value: 'OPSYS Domestic Outbound ',
  },
  {
    label: $localize`OPSYS International Outbound`,
    value: 'OPSYS International Outbound',
  },
  {
    label: $localize`NIS Outbound`,
    value: 'NIS Outbound',
  },
];
