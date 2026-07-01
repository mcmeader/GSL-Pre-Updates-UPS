export interface WarehouseScanRequest {
  warehousescans: {
    sortDate: string;
    sortCode: string;
    locations?: string[];
    trackingNumbers?: string[];
    fromFileUpload: boolean;
  };
}
