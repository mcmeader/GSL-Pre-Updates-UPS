export interface LocationErrorReports {
  response: {
    locationError: LocationError[];
  };
}

export interface LocationError {
  timeStamp: Date;
  location: string;
  loop: string;
  errorMessage: string;
  deviceName: string;
  trackNo: string;
  scanCode: string;
}

export interface GroupErrorReports {
  response: {
    groupError: GroupError[];
  };
}

export interface GroupErrorReportRequest {
  locationCode: string;
  groupCode: string;
  fromDate: string;
  toDate: string;
}

export interface LocationErrorReportRequest {
  locationCode: string;
  fromDate: string;
  toDate: string;
}

export interface GroupErrorReportResponse {
  timestamp: string;
  location: string;
  loop: string;
  errorMessage: string;
  deviceName: string;
  trackNo: string;
  scanCode: string;
}

export interface GroupError {
  trackNo: string;
  scanCode: string;
  groupId: string | null;
  timestamp: Date | null;
  logTimeStampDate: Date | null;
  location: string;
  loop: string;
  errorMessage: string;
  deviceName: string;
}
