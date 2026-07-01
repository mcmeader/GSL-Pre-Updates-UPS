export interface TestPackageMonitorResponse {
  code: number;
  status: string;
  response: TestPackageMonitor;
}

export interface TestPackageMonitor {
  testlist: TestPackage[];
  tol_len: string;
  tol_wid: string;
  tol_hg: string;
  tol_wg: string;
  scan_tol_len: string;
  scan_tol_wid: string;
  scan_tol_hg: string;
  scan_tol_wg: string;
}

export interface TestPackage {
  testTrackingNo: string;
  testLength: string;
  testHeight: string;
  testWidth: string;
  testWeight: string;
  locationId: string;
}

export interface TestPackageTolerances {
  tol_len: string;
  tol_wid: string;
  tol_hg: string;
  tol_wg: string;
  scan_tol_len: string;
  scan_tol_wid: string;
  scan_tol_hg: string;
  scan_tol_wg: string;
}
