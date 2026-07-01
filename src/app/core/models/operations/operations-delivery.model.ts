import { STOP_TYPE } from '../../enums/operations.enum';
import { InterceptError } from '../common/api.common.model';

export interface PickupDeliveryStopRequest {
  stop: {
    stopType?: STOP_TYPE;
    loop: string;
    stopId?: number; // mandatory on edit or commpleting a stop
    deviceStopId?: number;
    heatStopId?: string;
    userId: string;
    slicOverride?: string;
    countryOverride?: string;
    planSequence: number;
    planDate: Date; // YYYY-MM-dd
    density: string; // Residential or Commercial
    latitude?: number;
    longitude?: number;
    address: {
      consignee: string;
      country: string;
      postalCode: string;
      state: string;
      city: string;
      floor?: string;
      suite?: string;
      updateTimeStamp?: string; // 2024-01-22T18:41:32.804Z format
      address1?: string;
      address2?: string;
      address3?: string;
      streetParsed?: {
        prefix?: string;
        name?: string;
        suffix?: string;
        type?: string;
        number?: string;
      };
      addressLatitude?: string;
      addressLongitude?: string;
    };
    stopTime?: string; // 2024-01-22T18:41:32.804Z format; Mandatory when completed
    stopStartTime?: string; // 2024-01-22T18:41:32.804Z; format
    edwStartTime?: string;
    edwEndTime?: string;
    completed: boolean;
    confirmRouteStop?: boolean;
    uapId?: string;
  };
}

export interface CreateDeliveryRequest extends PickupDeliveryStopRequest {
  deliveryDetail?: {
    signatureConfirm?: string; //mandatory when completed for delivery stop with scanCode: KB
    infoNotice?: string;
    signaturePoints?: {
      signature?: [
        [
          {
            x: number; // 0
            y: number; // 0
          },
        ],
      ];
    };
    noInfoNoticeChecked?: boolean;
    accessPointProximity?: {
      proximityResponse?: boolean;
      latitude?: string;
      longitude?: string;
    };
    photoDetail?: {
      latitude?: string;
      longitude?: string;
      prompted?: boolean;
      captured?: boolean;
    };
  };
  deliveryPackages?: DeliveryPackage[];
}

export interface DeliveryPackage {
  trackingNumber: string;
  shipperAccount: string;
  declaredValue?: {
    // mandatory if amount due, only for pickup
    amount?: number;
    currency?: string;
  };
  paymentDue?: {
    // mandatory if amount due
    amount?: number;
    currency?: string;
  };
  payment?: {
    // mandatory if amount due
    amount?: number;
    currency?: string;
    type?: string;
  };
  remark?: string;
  position: number;
  deliveryPackageDetail?: {
    swapIndicator?: boolean;
    swapTrackingNumber?: string;
    accessPoint?: {
      sentToAccessPointId?: string;
      ni1Reason?: string;
      ni1Comments?: string;
    };
    leaveAt?: {
      leaveAtCode?: string;
      neighborAddress?: string;
      leaveAtOtherDesc?: string;
    };
  };
  taxId?: string;
  countryCode?: string;
  scanCode?: string;
  isIcod?: boolean;
  isCod?: boolean;
}

export interface CreateDeliveryResponse {
  code: number;
  status: string;
  message: string;
  error?: {
    code: number;
    deviceStatus: string;
    errors: [
      {
        field?: string;
        message?: string;
      },
    ];
    message: string;
    status: string;
  };
  errors?: InterceptError[];
  deviceStatus: string; //Active
  response: {
    summary: {
      txId: string;
      received: number;
      accepted: number;
      rejected: number;
    };
    stopId: number;
  };
}

export interface ValidateDeliveryPackageResponse {
  code: number;
  status: string;
  message: string;
  errors?: InterceptError[];
}

export interface ServiceLevelCodsResponse {
  code: number;
  status: string;
  response: {
    serviceLevels: ServiceLevelCods[];
  };
}

export interface ServiceLevelCods {
  code: string;
}
