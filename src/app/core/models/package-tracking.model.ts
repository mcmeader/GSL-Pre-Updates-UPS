//ALL of these fields are optional because the BE will not return the
//field if there is a null in the database, so any of these could
//be absent from the response
export interface OriginDetails {
  trackingNo?: string | null;
  altTracknum?: string | null;
  infoNoticeNumber1?: string | null;
  infoNoticeNumber2?: string | null;
  infoNoticeNumber3?: string | null;
  serviceTypeCode?: string | null;
  serviceTypeMnemonic?: string | null;
  uapPublicID: null;
  insertTime?: string | null;
  updateTime?: string | null;
  messageTime?: string | null;
  RDD?: string | null;
  RSDD?: string | null;
  shipperName?: string | null;
  shipper_number?: string | null;
  originAddress?: string | null;
  postalCode?: string | null;
  pickupDate?: string | null;
  SDD?: string | null;
  originSLIC?: string | null;
}

export interface DestinationDetails {
  locationRole?: string | null;
  countryCode?: string | null;
  destinationCenterSLIC?: string | null;
  destinationHubSLIC?: string | null;
  deliveryAddress?: string | null;
  postalCode?: string | null;
  consigneeEmail?: string | null;
  consigneePhone?: string | null;
  density?: string | null;
  weight?: string | null;
  weightUnit?: string | null;
  address?: string | null;
  consigneeName?: string | null;
  dimensions?: string | null;
}

export interface AccessorialsDetails {
  accessorials?: string | null;
  packageVoid?: string | null;
  myChoiceCustomer?: string | null;
  signatureRequired?: string | null;
  adultSignatureRequired?: string | null;
  interceptActive?: string | null;
  CODAmount?: string | null;
  CODCurrency?: string | null;
  CODIndicator?: string | null;
  ICODAmount?: string | null;
  ICODCurrency?: string | null;
  ICODIndicator?: string | null;
  ADLEligible?: string | null;
  CDIactive?: string | null;
  PDIActive?: string | null;
}

export interface HazmatAccessorials {
  HAZMAT?: string | null;
  CAPackage?: string | null;
  ADRPackageIndicator?: string | null;
  ADRPoints?: string | null;
  regQuantityCode?: string | null;
  transCat0Units?: string | null;
  transCat1Units?: string | null;
  transCat2Units?: string | null;
  transCat3Units?: string | null;
  transCat4Units?: string | null;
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

export interface LatestTracknum {
  slic?: string | null;
  trackingNumber?: string | null;
}

export interface PackageInquiry {
  originDetails: OriginDetails[];
  destDetails: DestinationDetails[];
  accessorials: AccessorialsDetails[];
  hazmatAccessorials: HazmatAccessorials[];
  latestTracknum?: LatestTracknum[];
  trackingID?: string | null;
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
