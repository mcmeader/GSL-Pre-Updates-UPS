export const CONST = {
  HEADER: $localize`Test Tracking Maintenance`,
  SUB_HEADER: $localize`Test Tracking Information`,
  ADD: $localize`Add`,
  INCH_UNIT: $localize`IN`,
  LB_UNIT: $localize`lb`,
  REMOVE: $localize`Remove Test Number`,
  REMOVE_MESSAGE: $localize`Are you sure you want to remove the
following test package? `,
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
  TEST_PACKAGE = 'testTrackingNo',
  LENGTH = 'testLength',
  WIDTH = 'testWidth',
  HEIGHT = 'testHeight',
  WEIGHT = 'testWeight',
  ACTIONS = 'actions',
}

export const ColumnText = {
  TEST_PACKAGE: $localize`Test Package`,
  LENGTH: $localize`Length`,
  WIDTH: $localize`Width`,
  HEIGHT: $localize`Height`,
  WEIGHT: $localize`Weight`,
  ACTIONS: $localize`Actions`,
};
