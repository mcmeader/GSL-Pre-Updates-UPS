import { InterceptError } from '../common/api.common.model';

export interface ExceptionsBuildingScanBody {
  code?: number;
  errors?: InterceptError[];
  scanType: string;
  loop: string;
  loadDate: Date;
  futureDate: Date;
  detail: string;
  trackingNumber: string[];
}

export interface RecentScansResponse {
  response: {
    recentBuildingScans: RecentScans[];
  };
}

export interface RecentScans {
  trackingNumber: string;
  scanType: string;
  scanDate: string;
  scanTime: string;
  loop: string;
}
