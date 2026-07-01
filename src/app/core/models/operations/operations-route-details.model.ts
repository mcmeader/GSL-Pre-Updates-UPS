export interface OperationsRouteDetails {
  scan: OperationsRouteDetail[];
}

export interface OperationsRouteDetail {
  id: number;
  type: string;
  state: string; // Pending or Final
  density: string;
  prn?: string;
  planseq: number;
  cosignee: string;
  address: string;
  city: string;
  postal: string;
  province: string;
  completiontime: string;
  stopDate: string;
  packagedetails: PackageDetails[];
  streetparsed: {
    prefix: string;
    name: string;
    suffix: string;
    type: string;
    number: string;
  };
  infoNotice?: string;
}

export interface PackageDetails {
  trackingnumber: string;
  committime: string;
  eta: string;
  scancode: string;
  description: string;
  remark?: string;
  amtdue: string;
  amtcollected: string;
  amtDeclared?: string;
  paymentType: string;
  shippernumber: string;
  position: number;
  scancodeDesc?: string;
}

export interface TableOperationsRouteDetails {
  index: number;
  displayStop: boolean;
  type: string;
  id: number;
  density: string;
  cosignee: string;
  address: string;
  city: string;
  postal: string;
  province: string;
  trackingNumber: string;
  commitTime: string;
  eta: string;
  completionTime: string;
  scanCode: string;
  description: string;
  isStopComplete?: boolean;
  amtDue: string;
  amtCollected: string;
  amtDeclared?: string;
  shipperNumber: string;
  stopDate: Date;
  planDate?: Date;
  paymentType?: string;
  prn?: string;
  noPackagePickupStatus?: string;
  taxid?: string;
  position?: number;
  scancodeDesc?: string;
  infoNotice?: string;
}

export interface ScanCodes {
  code: string;
  scansystem: string;
  description: string;
  isbldgscan: boolean;
  isdelscan: boolean;
  ispuscan: boolean;
  ispustopscan: boolean;
  isdelsuccess: boolean;
  isrettoups: boolean;
  isretailvisible: boolean;
  isretailpossession: boolean;
  isretaildispossession: boolean;
  iswebvisible: boolean;
  locCode: string;
  sigConfirm: string;
  infoNotice: string;
  futureDate: string;
  oldAddr: string;
  newAddr: string;
  isdriverload: boolean;
  isresolveinstructions: boolean;
  iscalltag: boolean;
  isdispocode: boolean;
  shortText: string;
}

export interface RouteDetailsResponse {
  code: number;
  status: string;
  response: {
    scan: OperationsRouteDetail[];
  };
}

export interface ScanCodesResponse {
  code: number;
  status: string;
  response: {
    scan: ScanCodes[];
  };
}
