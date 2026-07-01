import { ApiStatusResponse } from '../common/api.common.model';

export interface InboundScanRequest {
  request: InboundScanItemRequest[];
}

export interface InboundScanItemRequest {
  sortDate: string;
  sortCode: string;
  trackingNumber: string;
}

export interface InboundScanResponse extends ApiStatusResponse {
  deviceStatus: string;
  response: { webResponse: InboundScan[] };
}

export interface InboundScan {
  request: InboundScanItemRequest;
  inboundList: InboundListResponse[] | InboundListErrorResponse[];
}

export interface InboundListErrorResponse {
  errorMsg: string;
}

export interface InboundListResponse {
  response: { status: string; reason: string; flex: string };
}
