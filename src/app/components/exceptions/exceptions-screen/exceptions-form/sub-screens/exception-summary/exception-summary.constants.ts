import {
  Address,
  TrackingNumber,
} from 'src/app/core/models/exceptions/exceptions-page/exceptions-entry.model';

export const CONSTS = {
  PRINT_LABELS: $localize`Print Labels`,
  REPRINT_LABELS: $localize`Reprint Label`,
  TABLE_HEADER: $localize`Tracking Numbers in Event Batch`,
  BACK_BUTTON: $localize`New Exception`,
};

export enum SummaryColumnIds {
  TRACKING_NUMBER = 'trackingNumber',
  SHIPPER_ID = 'shipperId',
}

export interface SummaryItem {
  trackingNumber: string;
  shipperId: string;
  selectedServiceLevel: string;
  rtsShipperId?: string;
  rtsTrackingNumber?: string;
  selectedOriginalServiceLevel?: string;
  selectedRTSServiceLevel?: string;
  trackingNo?: string;
  isNewPtnNumber?: boolean;
  isPtnNumber?: boolean;
  isRtsNumber?: boolean;
  unknownShipperNumber?: boolean;
}

export interface SummaryData {
  eventType: string;
  reason: string;
  status: string;
  originalAddress: string;
  shipperAddress: string;
  summaryItems: SummaryItem[];
}

export interface DisplayData {
  eventType: string;
  reason: string;
  status: string;
  resolution: string;
  originalAddress?: Address;
  shipperAddress?: Address;
  selectedFutureDate?: string;
  tableData: TrackingNumber[];
}
