//ALL of these fields are optional because the BE will not return the
//field if there is a null in the database, so any of these could
//be absent from the response
export interface OriginDetails {
  shipperName?: string;
  originAddress?: string;
  postalCode?: string;
  pickupDate?: string;
  SDD?: string;
  originSLIC?: string;
  //Unused Fields in Package Inquiry
  rdd?: string;
  rsdd?: string;
}

export interface DestinationDetails {
  countryCode?: string;
  destinationCenterSLIC?: string;
  destinationHubSLIC?: string;
  deliveryAddress?: string;
  postalCode?: string;
  consigneeEmail?: string;
  consigneePhone?: string;
  density?: string;
  weight?: string;
  weightUnit?: string;
  address?: string;
  consigneeName?: string;
  dimensions?: string;
}

export interface AccessorialsDetails {
  packageVoid?: boolean;
  myChoiceCustomer?: boolean;
  signatureRequired?: boolean;
  adultSignatureRequired?: boolean;
  interceptActive?: boolean;
  CODAmount?: string;
  CODCurrency?: string;
  ICODAmount?: string;
  ICODCurrency?: string;
  ADLEligible?: boolean;
  CDIactive?: boolean;
  PDIActive?: boolean;
}

export interface HazmatAccessorials {
  HAZMAT?: string;
  CAPackage?: string;
  ADRPackageIndicator?: string;
  ADRPoints?: string;
  regQuantityCode?: string;
  units0?: string;
  units1?: string;
  units2?: string;
  units3?: string;
  units4?: string;
}

export interface ManifestHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  routeID: string;
  dfu: string;
  rsLabel: string;
  commitTime: string;
  updatedCommitTime: string;
  eventCreated: string;
  eventStored: string;
  intercept: string;
  duplicate: string;
  removal: string;
}

export interface AddressValidationHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  originalAddress: string;
  correctedAddress: string;
  valid: string;
  latLong: string;
  eventCreated: string;
  pinDrop: string;
  correctedValid: string;
  correctedLatLong: string;
}

export interface DeliveryHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  deliveyAddress: string;
  routeID: string;
  exception: string;
  stopTime: string;
  delivered: string;
  reason: string;
  intercept: string;
}

export interface PickupHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  pickupAddress: string;
  routeID: string;
  stopTime: string;
}

export interface ExceptionHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  pickupAddress: string;
  originalAddress: string;
  reason: string;
  newAddress: string;
  status: string;
  eventCreated: string;
  resolution: string;
  eventstorted: string;
}

export interface BuildingScanHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  routeID: string;
  reason: string;
  status: string;
  eventCreated: string;
  resolution: string;
  eventstorted: string;
}

export interface HandoverScanHistory {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  eventCreated: string;
  routeID: string;
  eventstorted: string;
  referenceID: string;
}

export interface PackageForecast {
  dateTimestamp: string;
  eventDescription: string;
  source: string;
  userID: string;
  originalAddress: string;
  preferredAddress: string;
  insertTime: string;
  updateTime: string;
  valid: string;
  latLong: string;
  PDIActive: string;
  ADLEligible: string;
}

export interface PackageInquiry {
  originDetails: OriginDetails[];
  destDetails: DestinationDetails[];
  accessorials: AccessorialsDetails[];
  hazmatAccessorials: HazmatAccessorials[];
  trackingID?: string;
  history?: object;
  followUp?: object;
}

export interface PackageHistory {
  manifestHistory: ManifestHistory[];
  addressValidationHistory: AddressValidationHistory[];
  intercept: [];
  delivery: DeliveryHistory[];
  pickup: PickupHistory[];
  exception: ExceptionHistory[];
  buildingScan: BuildingScanHistory[];
  handoverScan: HandoverScanHistory[];
  packageForecast: PackageForecast[];
}

export interface GetPackageInquiryBody {
  response: {
    packageInquiry: PackageInquiry[];
  };
}

export interface GetPackageHistoryBody {
  response: {
    packageHistoryEvents: PackageHistory[];
  };
}
