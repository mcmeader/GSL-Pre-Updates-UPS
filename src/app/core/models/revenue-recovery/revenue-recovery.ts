import { ApiResponse, ApiStatusResponse } from '../common/api.common.model';

export interface RevenueRecoveryRequest {
  sortDate: string;
  sortCode: string;
  trackingNumber?: string;
  intercept: boolean;
  localIntercept: boolean;
  additionalHandling?: string[];
  sizeAudit: SizeAuditItem | SizeAuditItem[] | null;
  weightAudit: WeightAuditItem | WeightAuditItem[] | null;
  wWEF: WWEFItem | null;
}

export interface SizeAuditItem {
  length: number;
  width: number;
  height: number;
  pallet?: boolean;
  unit?: string;
  uow?: string;
}
export interface WeightAuditItem {
  iweight: number;
  fweight: number;
  pallet?: boolean;
  trackingNumber?: string;
  unit?: string;
  uow?: string;
}
export interface WWEFItem {
  iweight: number;
  fweight: number;
  length: number;
  width: number;
  height: number;
  destCC: string;
  pallet: boolean;
}
export interface RevenueRecoveryResponse extends ApiResponse {
  response?: { resultMessages?: string[] };
  status: string;
}

export interface CountryLimitResponse extends ApiStatusResponse {
  deviceStatus: string;
  response: { countryLimits: CountryLimits[] };
}

export interface CountryLimits {
  countryCode: string;
  countryName: string;
  destination: string;
  origin: string;
  region: string;
  maxLength_M: number;
  maxWidth_M: number;
  maxHeight_M: number;
  maxWeight_M: number;
  maxLength_I: number;
  maxWidth_I: number;
  maxHeight_I: number;
  maxWeight_I: number;
}
