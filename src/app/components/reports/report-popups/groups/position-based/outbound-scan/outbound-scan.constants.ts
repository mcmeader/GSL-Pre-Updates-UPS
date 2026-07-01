export const OUTBOUND_SCAN = {
  HEADER: $localize`Outbound Scan Report`,
  SORT_DATE: $localize`Sort Date`,
  SORT_CODE: $localize`Sort Code`,
  REPORT_TYPE: $localize`Report Type`,
};

export const REPORT_NAME = $localize`OutboundScanReport`;

export const REPORT_TYPES = [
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
