export const CONSTS = {
  ACTIONS: $localize`Actions`,
  PRINT_LABEL: $localize`Print Shipping Label`,
  TABLE_HEADER: $localize`Recent Exceptions`,
};

export enum ColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SHIPPER_ID = 'shipperId',
  EVENT_TYPE = 'eventType',
  REASON = 'reason',
  STATUS = 'status',
  RESOLUTION = 'resolution',
}

export const ColumnText = {
  TRACKING_NUMBER: $localize`Tracking Number`.toUpperCase(),
  SHIPPER_ID: $localize`Shipper Id`.toUpperCase(),
  EVENT_TYPE: $localize`Event Type`.toUpperCase(),
  REASON: $localize`Reason`.toUpperCase(),
  STATUS: $localize`Status`.toUpperCase(),
  RESOLUTION: $localize`Resolution`.toUpperCase(),
};
