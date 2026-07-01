export const CONST = {
  REMOVE: $localize`Remove Tracking Number`,
  REMOVE_MESSAGE: $localize`Are you sure you want to remove the
following tracking number? `,
  INCH_UNIT: $localize`IN`,
  LB_UNIT: $localize`lb`,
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

export enum ConfiguredTableColumnIds {
  TRACKING_NUMBER = 'testTrackingNo',
  LENGTH = 'testLength',
  WIDTH = 'testWidth',
  HEIGHT = 'testHeight',
  WEIGHT = 'testWeight',
}

export const ConfiguredTableColumnText = {
  TRACKING_NUMBER: $localize`Tracking Number`,
  LENGTH: $localize`Length`,
  WIDTH: $localize`Width`,
  HEIGHT: $localize`Height`,
  WEIGHT: $localize`Weight`,
  ACTIONS: $localize`Actions`,
};

export type Configured = {
  testTrackingNo: string;
  testLength: number;
  testWidth: number;
  testHeight: number;
  testWeight: number;
};

export const CONFIGURED_MOCK_TABLE_CONSTS: Configured[] = [
  {
    testTrackingNo: '1501341233',
    testLength: 447,
    testWidth: 2.1,
    testHeight: 11.6,
    testWeight: 8.2,
  },
  {
    testTrackingNo: '6221376671',
    testLength: 6.7,
    testWidth: 6.7,
    testHeight: 26.3,
    testWeight: 6.7,
  },
  {
    testTrackingNo: '0500042814',
    testLength: 19.7,
    testWidth: 2.3,
    testHeight: 5.3,
    testWeight: 2.1,
  },
  {
    testTrackingNo: '4693691121',
    testLength: 6.7,
    testWidth: 5.3,
    testHeight: 8.2,
    testWeight: 11.6,
  },
  {
    testTrackingNo: '6557000265',
    testLength: 8.2,
    testWidth: 5.5,
    testHeight: 5.5,
    testWeight: 6.7,
  },
  {
    testTrackingNo: '7111924081',
    testLength: 26.3,
    testWidth: 6.7,
    testHeight: 2.1,
    testWeight: 2.1,
  },
  {
    testTrackingNo: '8524792206',
    testLength: 2.3,
    testWidth: 4.9,
    testHeight: 4.9,
    testWeight: 3.6,
  },
];
