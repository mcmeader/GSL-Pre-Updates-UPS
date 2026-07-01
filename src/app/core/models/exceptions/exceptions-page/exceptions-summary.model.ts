import { InterceptError } from '../../common/api.common.model';
import { Address, TrackingNumber } from './exceptions-entry.model';

export interface ExceptionSubmitRequest {
  reason: string;
  status?: string;
  resolution?: string;
  recentTracknos: TrackingNumber[];
  remarks: string;
  selectedFutureDate?: string;
  eventType: string;
  originalCustomer: Address;
  newCustomer: Address;
  showFutureDate: boolean;
  showAddressCorrScreen: boolean;
  showRTSAddInfoScreen: boolean;
}

export interface ExceptionSubmitResponse {
  code: number;
  status: string;
  errors?: InterceptError[];
  response: { labels: PrintLabel[] };
}

export interface PrintLabel {
  txID: string;
  labelType: string;
}

export interface ServiceLevelResponse {
  response: {
    serviceTypes: ServiceLevelType[];
  };
}

export interface ServiceLevelType {
  serviceType: string;
  code: string;
}
