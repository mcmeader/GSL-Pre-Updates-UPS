export const CONST = {
  REMOVE: $localize`Remove Scanner`,
  REMOVE_MESSAGE: $localize`Are you sure you want to remove the
following scanner? `,
  YES: $localize`Yes`,
  NO: $localize`No`.toUpperCase(),
  SAVE_MODAL: {
    HEADER: $localize`Save Edits`,
    BODY: $localize`Are you sure you want to save your changes?`,
    CONFIRM_BUTTON: $localize`Yes, Save`,
    REJECT_BUTTON: $localize`No`,
  },
  CANCEL_MODAL: {
    HEADER: $localize`Cancel`,
    BODY: $localize`Are you sure you want to cancel? Your changes will not be saved.`,
    CONFIRM_BUTTON: $localize`Yes, Cancel`,
    REJECT_BUTTON: $localize`No`,
  },
};

export enum ColumnIds {
  SCANNER_ID = 'scannerId',
  SORTER_ID = 'sorterId',
  SCANNER_DESCRIPTION = 'scannerDescription',
  ACTIONS = 'actions',
}

export const ColumnText = {
  SCANNER_ID: $localize`Scanner ID`,
  SORTER_ID: $localize`Sorter ID`,
  SCANNER_DESCRIPTION: $localize`Scanner Description`,
  ACTIONS: $localize`Actions`,
};

export type SiteScannerInformation = {
  scannerId: number;
  sorterId: number;
  scannerDescription: string;
};

export const SITE_SCANNER_MOCK_DATA: SiteScannerInformation[] = [
  {
    scannerId: 1501341233,
    sorterId: 447,
    scannerDescription: 'LAX002 001',
  },
  {
    scannerId: 6221376671,
    sorterId: 561,
    scannerDescription: 'LAX002 002',
  },
  {
    scannerId: 6221376686,
    sorterId: 234,
    scannerDescription: 'LAX002 003',
  },
];
