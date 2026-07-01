import { PickupDeliveryStopRequest } from './operations-delivery.model';

export interface CreatePickupRequest extends PickupDeliveryStopRequest {
  pickupDetail?: {
    pickupType?: string;
    pickupRequestNumber?: string;
    scanCode?: string;
    infoNotice?: string | null;
  };

  pickupPackages?: PickupPackage[];
}

export interface PickupPackage {
  trackingNumber?: string;
  shipperAccount?: string;
  paymentDue?: {
    amount?: string;
    currency?: string;
  };
  payment?: {
    amount?: string;
    currency?: string;
    type?: string;
  };
  taxId?: string;
  scanCode?: string;
  remark?: string;
  position: number;
}

export interface CreatePickupResponse {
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

export interface DeletePackageResponse {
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
