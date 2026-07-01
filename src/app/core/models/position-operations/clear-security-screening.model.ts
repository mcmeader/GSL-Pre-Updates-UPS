import { ApiStatusResponse } from '../common/api.common.model';

export interface SecurityScreeningMethodResponse extends ApiStatusResponse {
  deviceStatus: string;
  response: {
    methods: Methods[];
  };
}

export interface Methods {
  code: string;
  shortText: string;
}

export type CommodityVerificationResponse = SecurityScreeningMethodResponse;

export interface ClearSecurityRequest {
  sortDate: string;
  sortCode: string;
  screeningType: string;
  screeningMethod: string;
  screenerName: string;
  trackingNumber: string;
  secondaryScreening: boolean;
}

export interface ClearSecurityResponse extends ApiStatusResponse {}

export type ClearCommodityRequest = ClearSecurityRequest;

export interface ClearCommodityResponse extends ApiStatusResponse {}
