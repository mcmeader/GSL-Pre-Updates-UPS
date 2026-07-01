export const COMMON_CONSTS = {
  SELECT: $localize`Select`,
  SHIPPER_ID: $localize`Shipper Id`,
  TABLE_TRACKING_NUMBER: $localize`Tracking Number`,
  SHIPPER: $localize`Shipper Address`,
  ORIGINAL: $localize`Original Address`,
  CORRECTED_ADDRESS: $localize`Corrected Address`,
  REASON: $localize`Reason`,
  STATUS: $localize`Status`,
  EVENT_TYPE: $localize`Event Type`,
  HEADER: $localize`Exceptions`,
  RESOLUTION: $localize`Resolution`,
  CARD_TITLE: $localize`Exception Entry`,
  ADDRESS_CORR: $localize`Address Correction Additional Info`,
  BACK: $localize`Back`,
  SUBMIT: $localize`Submit`,
  NEXT: $localize`Next`,
  FUTURE_DATE: $localize`Future Date`,
};

export enum FormStep {
  EXCEPTION = 'Exceptions',
  RTS = 'rts',
  ADDITIONAL_INFO = 'Additional info',
  ADDRESS_CORR = 'Address Correction',
  SUMMARY = 'Summary',
}

export interface DropdownOptions {
  label: string;
  value: string;
}

export const REPRINT_LABEL = {
  FAILED_DOWNLOAD: $localize`Failed to Print One or More Labels`,
};
