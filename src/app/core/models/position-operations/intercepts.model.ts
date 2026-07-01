export interface InterceptSummary {
  trackingNumber: string;
  status: string;
  interceptType: string;
  time: string;
  date: string;
  reason: string;
  packageScanInfo?: PackageInfo;

  // Local Intercept expanded row data
  instructions?: string;
  requestingUser?: string;
  reasonCode?: string;
  resolutionCode?: string;
  resolutionDecode?: string;
  loadAllowed?: boolean;

  // Current intercept expanded row data
  position?: string;
  decodeSortCode?: string;
  scanType?: string;
}

export interface PackageInfo {
  trackingNo: string;
  status: string;
  origsort?: string;
  eventTime?: string; //"2025-07-15T22:21:48"
  user_id?: string;
  belt?: string;
  position?: string;
  decodeSortCode?: string;
  truncatedSortDate?: string; //30 Jul 25
  truncatedEventTime?: string; //15 Jul 25 22:21:48
  sortDate?: string; //2025-07-30
  uldNumber?: string;
}

export interface InterceptSummaryResponse {
  code: number;
  status: string;
  deviceStatus: string;
  response: {
    intercepts: InterceptSummary[];
  };
}

export interface AddInterceptSummaryResponse {
  code: number;
  status: string;
  message?: string;
  deviceStatus: string;
  response: {
    data: InterceptSummary;
  };
}
export interface CancelInterceptSummaryResponse {
  code: number;
  status: string;
  deviceStatus: string;
  response: {
    data: string;
  };
}

export interface AddInterceptSummaryRequest {
  trackingNumber: string;
}

export type CancelInterceptSummaryRequest = AddInterceptSummaryRequest;
