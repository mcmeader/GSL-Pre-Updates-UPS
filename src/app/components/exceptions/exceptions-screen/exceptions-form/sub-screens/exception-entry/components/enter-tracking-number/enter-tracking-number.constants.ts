import { AddToBatchResponseBody } from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';

export interface CheckNavigation {
  response: AddToBatchResponseBody;
  trackingNo?: string;
}

export const TOOLTIP_TEXT = {
  REPRINT: $localize`Reprint Shipping Label`,
  ADD_SHIPPER_ID: $localize`Add Shipper Id`,
};
