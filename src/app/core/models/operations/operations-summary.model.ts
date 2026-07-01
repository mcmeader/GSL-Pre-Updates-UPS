import { OperationsSummaryStatus } from './operations-summary-status.model';

export interface RouteSummary {
  id?: string;
  route: string;
  deliveryStops: OperationsSummaryStatus;
  deliveryVolume: OperationsSummaryStatus;
  pickupStops?: OperationsSummaryStatus;
  pickupVolume?: OperationsSummaryStatus;
  routeCompletionStatus: OperationsSummaryStatus;
}

export interface RouteSummaryResponse {
  response: {
    routesummary: RouteSummary[];
  };
}

export interface UploadFileResponse {
  code: number;
  status: string;
  message: string;
  errors?: [
    {
      code: number;
      field: string;
      message: string;
      trackingNumber: string;
    },
  ];
  deviceStatus?: string;
  response: {
    packages: {
      accepted: number;
      rejected: number;
      numOfLines: number;
      errorLines: [string];
    };
    buildingScans: {
      accepted: number;
      rejected: number;
      numOfLines: number;
      errorLines: [string];
    };
    stops: {
      accepted: number;
      rejected: number;
      numOfLines: number;
      errorLines: [string];
    };
    invalidLines: {
      accepted: number;
      rejected: number;
      numOfLines: number;
      errorLines: [string];
    };
    messages: string[];
    errorLines: [string];
  };
  error?: {
    code: number;
    response: {
      messages: string;
      errorLines: [string];
    };
  };
}

export interface TrackingNumberSearch {
  consigneePostal: string;
  consigneeName: string;
  consigneeAddr1: string;
  consigneePd1: string;
  consigneePd2: string;
  consigneePd3: string;
  consigneeFloorNumber: string;
  consigneeSuiteNumber: string;
  consigneeStreetNumber: string;
  latitude: string;
  longitude: string;
  tracknum: string;
  shipperNumber: string;
}

export interface TrackingNumberSearchResponse {
  code: number;
  status: string;
  response: TrackingNumberSearch;
}
