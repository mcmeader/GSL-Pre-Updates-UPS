export const ERROR_MESSAGES = {
  INVALID_ACCOUNT: 'Invalid Shipper Account',
  INVALID_TRACKING_NUMBER: 'Invalid tracking number',
  TRACKING_EXISTS: 'Tracking Number already exists in the batch',
  FULL_BATCH: 'You may not add any more tracking numbers to this batch',
  INTERCEPT_ERROR: 'Tracking Number either Intercepted or On Road Exception',
  INVALID_RTS_TRACKING_NO: 'Invalid RTS TrackingNumber',
  INVALID_RTS_SHIPPER_NO: 'Invalid RTS Shipper',
  SAME_RTS_SHIPPER_NO:
    'Do you want to continue processing the RTS without entering a new return tracking number',
};

export enum RADIO_VALUES {
  STATUS,
  RESOLUTION,
}
