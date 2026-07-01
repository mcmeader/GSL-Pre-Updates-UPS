import { ApiStatusResponse } from '../common/api.common.model';

export interface DeliveryManifestRoutes {
  response: {
    deliveryManifestRoutes: Routes[];
  };
}

export interface Routes {
  route: string;
}

export interface DeliveryManifestReportRequest {
  locationCode: string;
  fromDate: string;
  toDate: string;
  loop: string; // route value
}
export interface DeliveryManifestReport {
  response: DeliveryManifestReportResponse;
}
export interface DeliveryManifestReportResponse {
  deliveryManifest: DeliveryManifest[];
  delStops: number;
  delPkgs: number;
  otherPkgs: number;
  openStops: number;
  misDelStops: number;
  misDelPkgs: number;
  sendAgainCod: number;
  sendAgainPaid: number;
  netCod: number;
  offLoad: number;
  fromDate: string;
  toDate: string;
  percentageEdwMet: string;
}
export interface DeliveryManifest {
  stop: string;
  location: string;
  routeId: string;
  userId: string;
  planDate: string;
  customer: string;
  streetAddress: string;
  city: string;
  prov: string;
  postal: string;
  density: string;
  trackno: string;
  shipper: string;
  amtDue: string;
  amtCol: string;
  scancode: string;
  drLocation: string;
  infoNotice: string;
  sigClarify: string;
  dup: string;
  completed: string;
  edwStart: string;
  edwEnd: string;
  edwCommit: string;
  edwMet: string;
}
export interface DriverLoadRoutes {
  response: {
    dLRoutes: Routes[];
  };
}

export interface DriverLoadReportRequest {
  locationCode: string;
  date: string;
  loop: string;
}

export interface DriverLoadReportReport {
  response: {
    driverLoads: DriverLoad[];
  };
}

export interface DriverLoad {
  routeId: string;
  trackingNumber: string;
  scanTime: string;
  vehicleDetails: string;
  forecasted: string;
  scanned: string;
}
export interface LoadDiscrepancyRoutes {
  response: {
    loadDiscrepancyRoutes: Routes[];
  };
}

export type LoadDiscrepancyReportRequest = DeliveryManifestReportRequest;

export interface LoadDiscrepancyReport {
  response: {
    loadDiscrepancy: LoadDiscrepancy[];
    locationCode: string;
    locationName: string;
    loop: string;
    reportDate: string;
  };
}

export interface LoadDiscrepancy {
  loop: string;
  trackno: string;
  loadDate: string;
  time: string;
  driver: string;
}

export interface SendAgain {
  loop: string;
  city: string;
  customer: string;
  street: string;
  trackNo: string;
  date: string;
  code: string;
}

export interface SendAgainRoutes {
  response: {
    sendAgainRoutes: Routes[];
  };
}
export interface SendAgainReportRequest {
  locationcode: string;
  loop: string; // route value
}
export interface SendAgainReport {
  response: {
    sendAgain: SendAgain[];
    driver: string;
  };
}

export interface LocationInventoryReport {
  response: {
    locationInventory: LocationInventory[];
  };
}

export interface LocationInventory {
  app: string;
  location: string;
  name: string;
  countryCode: string;
  slic: string;
  region: string;
  district: string;
  model: string;
  os: string;
  serialNumber: string;
  currentVersion: string;
  staged: string;
  lastUpdate: string;
  simIccid: string;
  gprs: string;
}

export interface GroupInventoryReport {
  response: {
    groupInventory: GroupInventory[];
  };
}
export interface GroupInventory {
  app: string;
  location: string;
  name: string;
  countryCode: string;
  slic: string;
  region: string;
  district: string;
  model: string;
  os: string;
  serialNumber: string;
  currentVersion: string;
  staged: string;
  lastUpdate: string;
  simIccid: string;
  gprs: number;
}

export interface LocationForecastRequest {
  locationCode: string;
  date: string;
}

export interface LocationForecastReport {
  response: {
    date: string;
    locationForecastvsActual: LocationForecastvsActual[];
    siteCode: string;
    siteName: string;
    totalNumofFrcstPkgsNotFound: string;
    totalNumofPkgsDelNotFrcst: string;
    totalPercentofPkgsDelNotFrcst: string;
    totalactualDelPkgs: string;
    totalactualDelStops: string;
    totaldelPkgsFrcstvsPkgsActual: string;
    totaldelStopsFrcstvsStopsDel: string;
    totalforecastedDelPkgs: string;
    totalforecastedDelStops: string;
    totalpercentofFrcstPkgsNotFound: string;
  };
}

export interface LocationForecastvsActual {
  routeId: string;
  driver: string;
  forecastedDelStops: string;
  actualDelStops: string;
  delStopsFrcstvsStopsDel: string;
  forecastedDelPkgs: string;
  actualDelPkgs: string;
  delPkgsFrcstvsPkgsActual: string;
  totalNumofPkgsDelNotFrcst: string;
  TotalPercentofPkgsDelNotFrcst: string;
  NumofFrcstPkgsNotFound: string;
  percentofFrcstPkgsNotFound: string;
}

export interface AgedRetailStatusReportRequest {
  locationCode: string;
  locale: string;
}

export interface AgedRetailStatusReport {
  response: {
    agedRetailStatus: AgedRetailStatus[];
    location: string;
  };
}

export interface AgedRetailStatus {
  returnToUps: string;
  trackno: string;
  event: string;
  time: string;
}
export interface LocationSummaryReportRequest {
  locationcode: string;
  completeddate: string;
}

export interface LocationSummaryReport {
  response: {
    date: string;
    locationCode: string;
    locationName: string;
    summary: LocationSummary[];
    totalDeliveryPkgsNET: number;
    totalDeliveryStopsNET: number;
    totalMissedDelPkgs: number;
    totalMissedDelStop: number;
    totalMissedPickup: number;
    totalNetCOD: number;
    totalOffload: number;
    totalOpen: number;
    totalOther: number;
    totalPickupPkgsNET: number;
    totalPickupStopsNET: number;
    totalPkgs: number;
    totalSendAgainCOD: number;
    totalSendAgainPaid: number;
    totalStops: number;
  };
}

export interface LocationSummary {
  loop: string;
  driver: string;
  totalStops: number;
  totalPkgs: number;
  deliveryStopsNET: number;
  deliveryPkgsNET: number;
  pickupStopsNET: number;
  pickupPkgsNET: number;
  missedPickup: number;
  missedDelStop: number;
  missedDelPkgs: number;
  sendAgainCOD: number;
  sendAgainPaid: number;
  netCOD: number;
  offload: number;
  open: number;
  other: number;
}

export interface CODCollectedReportRequest {
  locationcode: string;
  fromdate: string;
  todate: string;
}

export interface CODCollectedReportResponse {
  response: {
    location: string;
    turninDate: string;
    CODCollectedCleared: CODCollectedCleared[];
    TotalExpectedCOD: string;
    TotalTurnedInCOD: string;
  };
}

export interface CODCollectedCleared {
  driver: string;
  customer: string;
  city: string;
  expected: number;
  comments: string;
  date: string;
  trackno: string;
  'ca/ch/cc': string;
  'd/p': string;
  turnedin: number;
}

export interface GroupForecastRequest {
  locationcode: string;
  date: string;
}

export interface GroupForecastReport {
  response: {
    groupForecastvsActual: GroupForecastvsActual[];
    group: string;
    groupName: string;
    date: string;
    totalforecastedDelStops: string;
    totalactualDelStops: string;
    totaldelStopsFrcstvsStopsDel: string;
    totalforecastedDelPkgs: string;
    totalactualDelPkgs: string;
    totaldelPkgsFrcstvsPkgsActual: string;
    totalNumofPkgsDelNotFrcst: string;
    totalPercentofPkgsDelNotFrcst: string;
    totalNumofFrcstPkgsNotFound: string;
    totalpercentofFrcstPkgsNotFound: string;
  };
}

export interface GroupForecastvsActual {
  location: string;
  name: string;
  forecastedDelStops: string;
  actualDelStops: string;
  delStopsFrcstvsStopsDel: string;
  forecastedDelPkgs: string;
  actualDelPkgs: string;
  delPkgsFrcstvsPkgsActual: string;
  totalNumofPkgsDelNotFrcst: string;
  TotalPercentofPkgsDelNotFrcst: string;
  NumofFrcstPkgsNotFound: string;
  percentofFrcstPkgsNotFound: string;
}
//
export interface NonBarCodeRequest {
  locationCode: string;
  date: string;
}

export interface NonBarCodeReport {
  response: {
    nonUpsBarcode: NonBarCode[];
  };
}
export interface NonBarCode {
  loop: string;
  trackNo: string;
  dateTime: string;
  type: string;
}

export interface AgedPackageStatusRouteRequest {
  locationcode: string;
}

export interface AgedPackageStatusRouteResponse {
  response: {
    agedPkgRoutes: Routes[];
  };
}
export interface AgedPackageStatusReportRequest {
  locationcode: string;
  loop: string;
}

export interface AgedPackageStatusReport {
  response: {
    agedPackageStatus: AgedPackageStatus[];
    location: string;
    loop: string;
    printed: string;
  };
}

export interface AgedPackageStatus {
  city: string;
  code: string;
  customer: string;
  date: string;
  dropOffDate: string;
  loop: string;
  street: string;
  trackNo: string;
}

export interface PackageNotFoundRequest {
  locationcode: string;
}

export interface PackageNotFoundReport {
  response: {
    packageNotFound: PackageNotFound[];
  };
}

export interface PackageNotFound {
  date: string;
  trackingnumber: string;
  scancode: string;
  customername: string;
  streetname: string;
  city: string;
  loop: string;
}

export interface GroupSummaryReportRequest {
  groupCode: string;
  date: string;
}

export interface GroupSummaryReport {
  response: {
    groupSummary: GroupSummary[];
    groupName: string;
    groupCode: string;
    date: string;
    totalDeliveryPkgsNet: number;
    totalDeliveryStopsNet: number;
    totalMissedDelPkgs: number;
    totalMissedDelStop: number;
    totalMissedPickup: number;
    totalNetCod: number;
    totalOffload: number;
    totalOpen: number;
    totalOther: number;
    totalPickupPkgsNet: number;
    totalPickupStopsNet: number;
    totalPkgs: number;
    totalSendAgainCod: number;
    totalSendAgainPaid: number;
    totalStops: number;
  };
}

export interface GroupSummary {
  location: string;
  name: string;
  totalStops: number;
  totalPkgs: number;
  deliveryStopsNet: number;
  deliveryPkgsNet: number;
  pickupStopsNet: number;
  pickupPkgsNet: number;
  missedPickup: number;
  missedDelStop: number;
  missedDelPkgs: number;
  sendAgainCod: number;
  sendAgainPaid: number;
  netCod: number;
  offload: number;
  open: number;
  other: number;
}

export interface CODOutForDeliveryReportRequest {
  locationCode: string;
  date: string;
}

export interface CODOutForDeliveryReportResponse {
  response: {
    location: string;
    date: string;
    CODOutForDelivery: CODOutForDelivery[];
  };
}

export interface CODOutForDelivery {
  date: string;
  driver: string;
  trackno: string;
  customer: string;
  city: string;
  amt: string;
}

export interface LocationEdwSummaryRequest {
  locationCode: string;
  date: string;
  loop: string;
}

export interface LocationEdwSummaryReport {
  response: {
    locationEDWSummary: LocationEDWSummary[];
    siteCode: string;
    siteName: string;
    date: string;
    totaltotalStops: string;
    totaltotalPkgs: string;
    totalnumOfTotalStopswithEDW: string;
    totalnumOfTotalStopsEDWMet: string;
    totalpercentOfTotalStopsEDWMet: string;
    totalnumOfCommittedStopswithEDW: string;
    totalnumOfCommittedStopsEDWMet: string;
    totalpercentOfCommittedStopsEDWMet: string;
  };
}

export interface LocationEDWSummary {
  routeId: string;
  driver: string;
  totalStops: string;
  totalPkgs: string;
  numOfTotalStopswithEDW: string;
  numOfTotalStopsEDWMet: string;
  percentOfTotalStopsEDWMet: string;
  numOfCommittedStopswithEDW: string;
  numOfCommittedStopsEDWMet: string;
  percentOfCommittedStopsEDWMet: string;
}

export interface GroupEdwSummaryRequest {
  groupcode: string;
  date: string;
}

export interface GroupEdwSummaryReport {
  response: {
    groupEDWSummary: GroupEDWSummary[];
    group: string;
    groupName: string;
    date: string;
    totalTotalStops: string;
    totalTotalPkgs: string;
    totalNumOfTotalStopswithEDW: string;
    totalNumOfTotalStopsEDWMet: string;
    totalPercentOfTotalStopsEDWMet: string;
    totalNumOfCommittedStopswithEDW: string;
    totalNumOfCommittedStopsEDWMet: string;
    totalPercentOfCommittedStopsEDWMet: string;
  };
}

export interface GroupEDWSummary {
  location: string;
  name: string;
  totalStops: string;
  totalPkgs: string;
  numOfTotalStopswithEDW: string;
  numOfTotalStopsEDWMet: string;
  percentOfTotalStopsEDWMet: string;
  numOfCommittedStopswithEDW: string;
  numOfCommittedStopsEDWMet: string;
  percentOfCommittedStopsEDWMet: string;
}

export interface BuildingScanExportRoutesRequest {
  locationcode: string;
}

export interface BuildingScanExportRoutes {
  response: {
    excepProcRoutes: Routes[];
  };
}

export interface BuildingScanExportReportRequest {
  locationcode: string;
  date: string;
  loop: string;
}

export interface BuildingScanExportReport {
  response: {
    buildingScanExport: BuildingScanExport[];
  };
}
export interface BuildingScanExport {
  locationcode: string;
  loop: string;
  scancode: string;
  tracknum: string;
  scantime: string;
  futuredate: string;
}

export interface PickupManifestRoutes {
  response: {
    dLRoutes: PickupRoutes[];
  };
}

export interface PickupRoutes {
  route: string;
}

export interface GetPickupManifest {
  response: {
    pickupManifests: PickupManifest[];
    location: string;
    loop: string;
    userId: string;
    pickupPackages: string;
    pickupStops: string;
    totalCollected: string;
    user: string;
  };
}

export interface PickupManifest {
  stop: number;
  location: string;
  loop: string;
  userId: string;
  planDate: string;
  customer: string;
  street: string;
  city: string;
  postalcode: string;
  trackno: string;
  shipper: string;
  scancode: string;
  time: string;
  prov: string;
  coll: string;
  val: string;
}

export interface ExcepProcRoutesRoutesRequest {
  locationcode: string;
}

export interface ExcepProcRoutes {
  response: {
    excepProcRoutes: Routes[];
  };
}

export interface ExcepProcReportRequest {
  locationcode: string;
  date: string;
  route: string;
}

export interface ExcepProcReport {
  response: {
    exceptionReport: ExceptionReport[];
  };
}
export interface ExceptionReport {
  locationId: string;
  routeId: string;
  userId: string;
  trackingNumber: string;
  scantime: string;
  reason: string;
  status: string;
  resolution: string;
}

export interface GroupErrorReportResponse extends ApiStatusResponse {
  response: {
    ediGroupErrorReport: GroupErrorReport[];
  };
}

export interface GroupErrorReport {
  count: string;
  groupId: number;
  insertTime: string;
  locCode: string;
  message: string;
  pickupDate: string;
  reference: string;
  shipper: string;
}

export interface EDIReportResponse extends ApiStatusResponse {
  response: {
    ediReport: EDIReport[];
  };
}

export interface EDIReport {
  loccode: string;
  pickupDate: string;
  timestamp: string;
  reference: string;
  shipper: string;
  totalCount: number;
  trackRef: string;
  success: boolean;
}
export interface EDIGroupReportResponse extends ApiStatusResponse {
  response: {
    ediGroupReport: EDIGroupReport[];
  };
}

export interface EDIGroupReport {
  groupId: number;
  loccode: string;
  pickupDate: string;
  timestamp: string;
  reference: string;
  shipper: string;
  totalCount: string;
  trackRef: string;
  success: string;
}

export interface EDIErrorReportResponse extends ApiStatusResponse {
  response: {
    ediErrorReport: EDIErrorReport[];
  };
}
export interface EDIErrorReport {
  locCode: string;
  insertTime: string;
  shipper: string;
  pickupDate: string;
  reference: string;
  count: string;
  message: string;
}

export interface InboundExtractRequest {
  sortCode: string;
  sortDate: string;
}
export interface InboundExtractResponse extends ApiStatusResponse {
  response: {
    inboundExtract: InboundExtract[];
  };
}

export interface InboundExtract {
  extract: string;
}

export type WarehouseScanReportRequest = InboundExtractRequest;
export interface WarehouseScanReportResponse extends ApiStatusResponse {
  response: {
    warehouseScan: WarehouseScan[];
  };
}
export interface WarehouseScan {
  tracking: string;
  sortDate: string;
  sortCode: string;
  warehouseScan: string;
  warehouseOut: string;
  location: string;
  statusCode: string;
  reasonCode: string;
  sec2: string;
  sec1: string;
  acasHold: string;
}

export interface OutboundScanRequest {
  sortCode: string;
  localDate: string;
  pkgscans: string;
}

export interface OutboundScanResponse extends ApiStatusResponse {
  response: {
    outboundScan: OutboundExtract[];
  };
}

export interface OutboundScan {
  site: string;
  cc: string;
  slic: string;
  uldNumber: string;
  sealControlNumber: string;
  trackingNumber: string;
  sortDate: string;
  scanDateTime: string;
  userId: string;
}

export interface OutboundExtractRequest {
  sortCode: string;
  sortDate: string;
  extractType: string;
}
export interface OutboundExtractResponse extends ApiStatusResponse {
  response: {
    outboundExtract: OutboundExtract[];
  };
}

export interface OutboundExtract {
  site: string;
  cc: string;
  slic: string;
  uldNumber: string;
  sealControlNumber: string;
  trackingNumber: string;
  sortDate: string;
  scanDateTime: string;
  userId: string;
}

export interface RevenueRecoveryAuditRequest {
  sortCode: string;
  sortDate: string;
}

export interface RevenueRecoveryAuditResponse extends ApiStatusResponse {
  response: {
    revenueRecoveryAudit: RevenueRecoveryAudit[];
  };
}

export interface RevenueRecoveryAudit {
  sortDate: string;
  sortCode: string;
  auditType: string;
  trackingNumber: string;
  length: string;
  width: string;
  height: string;
  weight: string;
  timestamp: string;
}

export type ExceptionScanRequest = InboundExtractRequest;

export interface ExceptionScanResponse extends ApiStatusResponse {
  response: {
    exceptionScans: ExceptionScans[];
  };
}

export interface ExceptionScans {
  locationCode: string;
  slic: string;
  userId: string;
  trackingNumber: string;
  scanTime: string;
  reason: string;
  status: string;
  resolution: string;
}

export interface ManifestRequest {
  sortDate: string;
}
export interface ManifestResponse extends ApiStatusResponse {
  response: {
    manifest: Manifest[];
  };
}

export interface Manifest {
  recordType: string;
  cc: string;
  slic: string;
  userId: string;
  trackNum: string;
  scanTime: string;
  ref: string;
}

export interface EquipmentNumRequest {
  sortDate: string;
}
export interface EquipmentNumResponse extends ApiStatusResponse {
  response: {
    nums: string[];
  };
}
export interface UldExtractRequest {
  location: string;
  sortDate: string;
  equipNumber: string;
}
export interface UldExtractResponse extends ApiStatusResponse {
  response: {
    report: UldExtractReport[];
  };
}

export interface UldExtractReport {
  locCode: string;
  originSort: string;
  sortdate: string;
  uldNumber: string;
  uldType: string;
  trackingnumber: string;
  eventtime: string;
  username: string;
  destSlic: string;
  destSort: string;
}

export type HeavyGoodsForecastRequest = {
  fromDate: string;
  toDate: string;
  inboundForecast: string;
};

export interface HeavyGoodsForecastResponse extends ApiStatusResponse {
  response: {
    heavygoodsForecast: HeavyGoodsForecast[];
  };
}

export interface HeavyGoodsForecast {
  trackingNumber: string;
  shipperNumber: string;
  serviceType: string;
  plannedPickupDate: string;
  actualPickupDate: string;
  actualPickupTime: string;
  needate: string;
  neetime: string;
  uldNumber: string;
  plannedPickup: string;
  originSlic: string;
  inboundSlic: string;
  finalDestSlic: string;
  pickupUserId: string;
  pickupCustomerName: string;
  pickupAddress: string;
  pickupCity: string;
  pickupState: string;
  pickupPostal: string;
  weight: string;
  unit: string;
  size: string;
  accessorialDetails: string;
  actualSlic: string;
}

export interface SCIReportResponse extends ApiStatusResponse {
  response: {
    sciReport: SCIReport[];
  };
}

export interface SCIReport {
  id: number;
  pickupDate: string;
  processTimestamp: string;
  refNumber: string;
  shipperNumber: string;
  totRecCount: string;
  trackingId: string;
  success: string;
}

export interface SCIErrorReportResponse extends ApiStatusResponse {
  response: {
    errorReports: SCIErrorReport[];
  };
}

export interface SCIErrorReport {
  inserttime: string;
  shipper: string;
  ref5: string;
  pickupDate: string;
  pkgcount: string;
  loginfotxt: string;
}
