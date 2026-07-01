export interface CODOutstandingReportRequest {
  fromdate: string;
  todate: string;
  locationcode?: string;
  groupCode?: string;
}

export interface CODOutstandingReportResponse {
  response: {
    location?: string;
    turninDate?: string;
    CODCollectedCleared: CODOutstandingReport[];
    TotalExpectedCOD?: string;
    TotalTurnedInCOD?: string;
  };
}

export interface CODOutstandingReport {
  driver?: string;
  loop?: string;
  trackno?: string;
  customer?: string;
  city?: string;
  expected?: string;
  'ca/ch/cc'?: string;
  'd/p'?: string;
  turnedin?: string;
  comments?: string;
  codturnindate?: string;
  date?: string;
  locationcode?: string;
}
