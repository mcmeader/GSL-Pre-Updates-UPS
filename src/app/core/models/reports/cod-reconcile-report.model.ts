import { Routes } from './reports.model';

export interface CODReconcileRoutes {
  response: {
    CODReconcileRoutes: Routes[];
  };
}

export interface CODReconcileReportRequest {
  fromDate: string;
  toDate: string;
  route: string;
  locationCode?: string;
  groupCode?: string;
}

export interface CODReconcileReportResponse {
  response: {
    CODReconcile: CODReconcileReport[];
  };
}

export interface CODReconcileReport {
  countryCode: string;
  slic: string;
  location: string;
  stopDate: string; // YYYY-MM-dd
  routeId: string;
  shipper: string;
  trackingNumber: string;
  payAmount: string;
  payType: string;
  stopType: string;
}
