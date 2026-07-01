import { ApiResponse } from '../common/api.common.model';

export interface EnhancedInboundScanRequest {
  request: EnhancedInboundScanRequestItem[];
}
export interface EnhancedInboundScanRequestItem {
  sortDate: string;
  sortCode: string;
  trackingNumber: string;
}
export interface EnhancedInboundScan {
  trackingNumber: string;
  sortDate: string;
  sortCode: string;
  status: string;
  reason: string;
  flex: string;
  odcStatus: string;
  odcReason: string;
  odcReasonDescription: string;
  resolution: string;
  resolutionDescription: string;
  completedBy: string;
  showButton: boolean;
  flexTestRequired: boolean;
  completed: boolean;
  acasHold: boolean;
  trackingNumUpdateReq: boolean;
  index: number;
}
export interface EnhancedInboundItem extends EnhancedInboundData {
  request: EnhancedInboundScanRequestItem;
}
export interface EnhancedInboundData {
  opsysData: {
    status: string;
    reason: string;
    flex: string;
  };
  enrichedData: {
    status: string;
    reason: string;
    reasonDesc: string;
    resolution: string;
    resolutionDesc: string;
    completedBy: string;
  };
  status: {
    flexTestRequired: boolean;
    completed: boolean;
    acasHold: boolean;
    showButton: boolean;
    trackingNumUpdateReq: boolean;
  };
}
export interface EnhancedInboundScanResponse {
  response: { responses: EnhancedInboundItem[] };
}

export interface CompleteTaskRequest {
  inboundScan: {
    sortDate: string;
    trackingNumber: string;
    sortCode: string;
  };
  properties: {
    index: number;
    newTrackingNumber: string;
    flexTestPassed: boolean;
  };
}

export interface CompleteTaskResponse extends ApiResponse {
  status: POPUP_OPTIONS;
}

export type CompleteFlexTestRequest = CompleteTaskRequest;

export type CompleteFlexTestResponse = CompleteTaskResponse;

export type NewTrackingNumberRequest = CompleteTaskRequest;

export type NewTrackingNumberResponse = CompleteTaskResponse;

export enum POPUP_OPTIONS {
  CONFIRM,
  REJECT,
}
