export interface GetTestTrackingInformationResponse {
  code: number;
  status: string;
  response: TestTrackingInformation;
}

export interface TestTrackingInformationRequest {
  locationId: string;
  testTrackingNo: string;
  testLength: string;
  testHeight: string;
  testWidth: string;
  testWeight: string;
}

export interface TestTrackingInformation {
  trackingList: TestTracking[];
  locationId: string;
}

export interface TestTracking {
  testTrackingNo: string;
  testLength: string;
  testHeight: string;
  testWidth: string;
  testWeight: string;
  locationId: string;
  index?: number | null;
}
