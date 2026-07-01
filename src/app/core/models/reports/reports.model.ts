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
  location: string;
  route: string;
  user: string;
}

export interface DeliveryManifest {
  stop: number;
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
  completed: string | null;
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
    groupCode: string;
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
  lastCommunicate: string;
  gprs: string;
}

export interface GroupInventoryReport {
  response: {
    inventory: GroupInventory[];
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
  lastCommunicate: string;
  bluetooth: string;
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
  fromdate: string;
  todate: string;
  groupCode?: string;
  locationcode?: string;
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
  date?: string;
  codturnindate?: string;
  locationcode?: string;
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
  prn: string;
}

export interface GetDryIceResponse {
  code: number;
  status: string;
  response: GetDryIce[];
}

export interface GetDryIce {
  loop: string;
  trackNum: string;
  stopType: string;
  state: string;
  scheduledDate: string;
  stopTime: string | null;
  dryIceWeight: number;
  dryIceWeightUnit: string;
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
