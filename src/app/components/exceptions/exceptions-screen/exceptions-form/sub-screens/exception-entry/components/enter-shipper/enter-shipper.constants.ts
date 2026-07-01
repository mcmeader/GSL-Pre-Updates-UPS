export const CONSTS = {
  ENTER_SHIPPER: $localize`Enter Shipper`,
  DONE: $localize`Done`,
};

export interface TrackingNumber {
  trackingNumber: string;
  shipperId?: string;
  isExist?: boolean;
}
