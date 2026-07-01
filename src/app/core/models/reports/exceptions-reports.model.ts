export interface HandoverReferenceNumsResponse {
  response: {
    handoverScanRefNumbers: HandoverReferenceNums[];
  };
}

export interface HandoverReferenceNums {
  referenceNumber: string;
}

export interface HandoverResponse {
  response: {
    handoverScan: HandoverScan[];
  };
}

export interface HandoverScan {
  trackingNumber: string;
  referenceNumber: string;
  routeId: string;
  scanTime: Date;
}
