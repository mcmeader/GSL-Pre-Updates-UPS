export interface ExceptionsTableResponse {
  response: {
    exceptionsTable: ExceptionTable[];
  };
}

export interface ExceptionTable {
  trackingNumber: string;
  shipperId: string;
  eventType: string;
  reason: string;
  status: string;
  resolution: string;
}
