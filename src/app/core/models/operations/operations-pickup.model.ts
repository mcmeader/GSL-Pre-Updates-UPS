import { FormControl } from '@angular/forms';
import { Items } from '../common/items.model';
import { Days } from './operations-scheduled-pickup.model';

export interface OperationsPickup {
  id: number;
  route: string;
  stopType: string;
  IDOsuggestion: string;
  status: string;
  packageType: string;
  shipperPrn: string;
  customerName: string;
  streetAddress: string;
  city: string;
  province: string;
  postal: string;
  readyTime: string;
  commitTime: string;
  completeTime?: string;
  addressCorrected?: boolean;
  isRouteAssigned?: boolean;
  countryCode: string;
  latValue?: string;
  longValue?: string;
  idoEnabled?: boolean;
}

export interface OperationsPickupResponse {
  response: {
    pickupAssignments: OperationsPickup[];
  };
}

export interface PickupAssignmentsResponse {
  response: {
    'Pickup Assignments': OperationsPickup[];
  };
}

export interface SaveScheduledPickupRequest {
  schedulePickup: {
    id: number;
    status?: string;
    IDOsuggestion?: string;
    packageType?: string;
    ondemandPickUp: boolean;
    daysAssigned: Days;
    pickupRequest: string;
    pickupPoint: string;
    route: string;
    startDate: string;
    endDate: string;
    readyTime: string;
    commitTime: string;
    closingTime: string;
    interruptDate: string;
    restartDate: string;
    customerInfo: {
      shipperNo: string;
      customerName: string;
      contactName: string;
      contactNumber: string;
      streetAddress: string;
      prefix: string;
      streetName: string;
      suffix: string;
      suite: string;
      floor: string;
      cityTown: string;
      province: string;
      postalCode: string;
      latitude: string;
      longitude: string;
    };
    additionalInfo: string;
    SSCDescription: string;
  };
}

export interface SaveScheduledPickupResponse {
  code: number;
  status: string;
  message: string;
  errors?: [
    {
      code: 0;
      field: string;
      message: string;
    },
  ];
  response?: {
    id: number;
  };
}

export interface ValidateAddressRequest {
  addressValidation: {
    orderNumber: string;
    userId: string;
    address: {
      consignee: string;
      city: string;
      state: string;
      postalCode: string;
      country?: string;
      floor: string;
      suite: string;
      streetParsed: {
        number: string;
        name: string;
        prefix: string;
        suffix: string;
        type: string;
      };
    };
  };
}

export interface ValidateAddressResponse {
  status: string;
  trkNum: string;
  address?: {
    cnsNa: string;
    attn?: string;
    stNumLw?: string;
    stNumHi?: string;
    stNumParity?: string;
    stPfx?: string;
    stNa?: string;
    stType?: string;
    stSfx?: string;
    secType?: string;
    secNumLw?: string;
    secNumHi?: string;
    secNumParity?: string;
    matchType?: string;
    urb?: string;
    city?: string;
    state?: string;
    pslCd?: string;
    cnyCd?: string;
    latNr: string;
    lngNr: string;
    rmNr?: string;
    flrNr?: string;
  };
}

export interface AssignReassignRequest {
  ondemandPickup: OnDemandPickupBody[];
}

export interface OnDemandPickupBody {
  orderNumber: string;
  route: string;
}

export interface AssignReassignResponse {
  code: number;
  status: string;
  message: string;
}

export interface PickupColumn {
  itemId: string;
  ids: [];
  checkAllIds: boolean;
  searchResults: Items[];
  formControl: FormControl;
  selectedOption?: string;
}
