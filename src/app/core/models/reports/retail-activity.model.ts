export interface RetailActivityReportRequest {
  locationCode: string;
  date: string;
}
export interface RetailActivityReport {
  response: {
    retailActivity: RetailActivityItem[];
    location: string;
    date: string;
  };
}

export interface RetailActivityItem {
  trackNo: string;
  event: string;
  time: string;
  receivedBy: string;
}
