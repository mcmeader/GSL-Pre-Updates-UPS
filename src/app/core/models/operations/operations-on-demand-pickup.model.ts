import {
  CurrentPickupAddress,
  OnDemandPickupAddress,
} from './on-demand-pickup-address.model';

export interface OnDemandPickup {
  requestShipperNo: string;
  orderType: string;
  cstcSiteName?: string;
  orderDate: Date;
  serviceCenter?: string;
  cstcOperator?: string;
  serviceDate: Date;
  preferredCustomer?: string;
  cstcSitePhone?: string;
  serviceType?: string;
  packageType?: string;
  shipPUCharge?: number;
  copAmountDue?: number | null;
  pickUpAmt?: number | null;
  shipperNumber: string;
  packageWeight?: string;
  vatPortion?: string;
  pickupNumber?: string;
  overWeight?: string;
  driverInstructions?: string;
  readyTime: string;
  commitTime: string;
  closingTime: string;
  additionalInformation?: string;
}

export interface OnDemandPickupResponse {
  response: {
    onDemandPickup: OnDemandPickup;
    currentPickupAddress: CurrentPickupAddress;
    originalAddress: OnDemandPickupAddress;
    parsedAAAAddress: OnDemandPickupAddress;
    sscDescription: string;
    additionalInformation: string;
    driverReply: string;
  };
}

export interface EditOnDemandPickupRequest {
  ondemandPickup: {
    orderNumber: string;
    readyTime: string;
    closingTime: string;
    commitTime: string;
    updateTime?: string;
    custName: string;
    contName: string;
    contact: string;
    suite: string;
    prefix: string;
    streetName: string;
    streetAddress: string;
    streetType: string;
    suffix: string;
    floor: string;
    cityTown: string;
    province: string;
    postalCode: string;
    latitude: string;
    longitude: string;
    addlinfo: string;
    status?: string;
    IDOsuggestion?: string;
    packageType?: string;
  };
}
export interface EditOnDemandPickupResponse {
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
  response?: object;
}

export interface AddOnDemandPickupRequest {
  onDemand: string;
  startDate: string;
  shippingNumber: string;
  customerName: string;
  contactName: string;
  phoneNumber: string;
  streetAddress: string;
  streetName: string;
  streetType: string;
  politicalDivision1: string;
  politicalDivision2: string;
  room: string;
  floor: string;
  postalCode: string;
  readyTime: string;
  commitTime: string;
  closingtime: string;
  comments: string;
  latitude: string;
  longitude: string;
  pickupPoint: string;
  orderType: string;
  route: string;
  sscCodes: string;
  streetSuffix: string;
  streetPrefix: string;
  prnNr: string;
  status?: string;
  IDOSuggestion?: string;
  packageType?: string;
}

export interface AddOnDemandPickupResponse {
  code: number;
  status: string;
  message: string;
}
