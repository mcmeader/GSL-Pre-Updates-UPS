import {
  CONFIRM_BUTTON,
  REJECT_BUTTON,
} from 'src/app/components/shared/shared-constants';

export const CONSTS = {
  ORIGINAL_SERVICE_LEVEL: $localize`Original Service Level`,
  NEW_SERVICE_LEVEL: $localize`New Service Level`,
  RTS_TRACKING_NUMBER: $localize`RTS Tracking Number`,
  RTS_SHIPPER_NUMBER: $localize`RTS Shipper Id`,
  TRACKING_NUMBER_PLACEHOLDER: $localize`Enter Tracking No.`,
  SHIPPER_NUMBER_PLACEHOLDER: $localize`Enter Shipper Number`,
};

export enum AdditionalInfoColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SHIPPER_ID = 'shipperId',
  ORIG_SERVICE_LEVEL = 'origserviceLevel',
  RTS_TRACKING_NUMBER = 'rtsTrackingNumber',
  RTS_SHIPPER_NUMBER = 'rtsShipperId',
  NEW_SERVICE_LEVEL = 'newserviceLevel',
}

export enum FormMode {
  ADD,
  EDIT,
}

export const CONFIRM_MODAL = {
  header: $localize`Process RTS`,
  body: $localize`Do you want to continue processing the RTS without entering a new return tracking number?`,
  confirmButtonText: CONFIRM_BUTTON,
  rejectButtonText: REJECT_BUTTON,
};
