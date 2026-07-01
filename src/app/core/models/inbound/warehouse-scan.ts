export interface WarehouseOutboundRequest {
  sortDate: string;
  sortCode: string;
  trackingNumbers: string[];
  fromFileUpload: boolean;
}

export interface WarehouseOutbound {
  item: string;
  sortCode: string;
  sortDate: string;
  code: string;
  status: string;
  reason: string;
  flex: string;
}
