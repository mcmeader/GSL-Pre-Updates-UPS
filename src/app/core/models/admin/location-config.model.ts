/*********** SECTIONS *****************/
export interface TopSection {
  customerScanType: string | null;
  customerValidateType: string | null;
  customerType: number;
  dataRetentionDays: number;
  siteType: string;
  smartDataThreshold: number;
  weekendOpsThreshold: number;
  forceAgentScan: boolean;
}

export interface GslConfigurations {
  positionBasedOps: boolean;
  blaEnabled: boolean;
  glsEnabled: boolean;
  securityScreening: boolean;
  inbound: boolean;
  carryOver: boolean;
  tslSmartEnabled: boolean;
  commodityVerification: boolean;
  enhancedInboundScan: boolean;
  bulkPtnAllowed: boolean;
  edi: boolean;
  manifestVisibility: boolean;
  allowOpsysWebCall: boolean;
  deleteUld: boolean;
  uldExtractEnabled: boolean;
  ftpScanEvents: boolean;
  revRecovery: boolean;
  sortSchedule: boolean;
  ediDetails: EDIDetails;
  ftpEvents: FtpScanEvent[];
  revenueRecoveryDetails: RevenueRecoveryDetails;
  sortScheduleDetails: SortSchedule[];
}

export interface CustomerConfigurations {
  cvis: boolean;
  customerLocationApi: boolean;
  customer: boolean;
  cvisSmartEnabled: boolean;
  customerCounter: boolean;
  cvisSmartDetails: SmartEnabledDetails;
  customerLocationDetails: CustomerSchedule[];
}

export interface EquipmentHandling {
  ahcs: boolean;
  tfcs: boolean;
  loadHandling: boolean;
  alp: boolean;
}

export interface ExternalSystems {
  messagingActive: boolean;
  intercepts: boolean;
  gioEnabled: boolean;
  opsys: boolean;
  hmmsEnabled: boolean;
  rcc: boolean;
  collectShippers: boolean;
}
/**********************************/

/*********** GSL CONFIGS *****************/
export interface EDIDetails {
  ediDelay: boolean;
  ediDelayInterval: number;
}

export interface FtpScanEvent {
  id: number;
  locationId: number;
  sftpPortnum: number;
  isSecureftp: boolean;
  isftps: boolean | null;
  hostName: string;
  directory: string;
  userName: string;
  password: string;
}

export interface RevRecoveryCfg {
  //Update on post from form
  origSlic: string;
  origCountry: string;
  locCode: string;
  //
  id: number;
  locationId: number;
  destSlic: string | null;
  destCountry: string | null;
  uowTrkNumberType: string;
  uintOfMeasureDimCode: string;
  uintOfMeasureWgtCode: string;
  untOfMeasureSystem: string;
  maxWeight: number;
  minWeight: number;
  maxDimension: number;
  minDimension: number;
  maxGirthDimension?: number;
  minGirthDimension?: number;
}

export interface RevenueRecoveryDetails {
  revRecoveryPackage: RevRecoveryCfg;
  revRecoveryPallet: RevRecoveryCfg;
}

export interface SortSchedule {
  sortType: string; //(hardcoded)
  sortCode: string; //(hardcoded)
  idx: number; //(hardcoded 0-7 based on sortType)
  sun: LocSortScheduleField;
  mon: LocSortScheduleField;
  tue: LocSortScheduleField;
  wed: LocSortScheduleField;
  thr: LocSortScheduleField;
  fri: LocSortScheduleField;
  sat: LocSortScheduleField;
}

export interface LocSortScheduleField {
  startTime: string; //(HH:MM)
  endTime: string; //(HH:MM)
  offset: number;
}
/**********************************/

/*********** CUSTOMER CONFIGS *****************/
export interface CustomerSchedule {
  id?: number;
  sort: string;
  sun: number;
  mon: number;
  tue: number;
  wed: number;
  thr: number;
  fri: number;
  sat: number;
}
export interface SmartEnabledDetails {
  cvisHardware: boolean;
  cvisIterations: number;
}
/**********************************/
