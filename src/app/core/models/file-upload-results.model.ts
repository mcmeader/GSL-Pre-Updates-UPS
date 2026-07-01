import { WarehouseScan } from 'src/app/components/shared/table/warehouse-scan-table/warehouse-scan-table.constant';
import { ApiStatusResponse } from './common/api.common.model';
import { WarehouseOutbound } from './inbound/warehouse-scan';

export interface FileUploadResponse extends ApiStatusResponse {
  deviceStatus: string;
  response: FileResponse;
}

//From API
export interface FileResponse {
  success: boolean;
  msgName: string;
  whseScans?: WarehouseScan[] | WarehouseOutbound[];

  //Intercept
  accepted?: number;
  rejected?: number;
  message?: string[];

  //Non Intercept
  resultMessages?: string[];
  itemsReceived?: number;
  itemsAccepted?: number;
  itemsRejected?: number;
  itemsNonProcessed?: number;
}

//Results from File Upload in Signal
export type FileUploadResults = {
  fileName: string;
  fileSize: number;
  uniqueUploadId: string;
  received: number;
  accepted: number;
  rejected: string[];
  itemsNonProcessed: string[];
  inspectLines?: string[];
  rejectedDueToInspect?: string;
};
