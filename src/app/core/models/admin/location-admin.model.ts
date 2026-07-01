export interface CurrentLocation {
  groupCode: string;
  location: LocationProfile | null;
}

export interface LocationGroup {
  [index: string]: string | number | boolean;
  id: number;
  version: number;
  code: string;
  name: string;
  numberOfSites: number;
}

export interface GetLocationGroups {
  code: number;
  status: string;
  response: {
    locationGroups: LocationGroup[];
  };
}

export interface Location {
  id: number;
  apiKey: string;
  byod: boolean;
  country: string;
  district: string;
  gioEnabled: boolean;
  ido: boolean;
  locationCode: string;
  locationName: string;
  messaging: boolean;
  mnemonic: string;
  pkgSlic: string;
  region: string;
  hubSlic?: string;
  locationSetup?: string;
}

export interface GetLocationsByGroup {
  code: number;
  status: string;
  response: {
    locations: Location[];
  };
}

export interface Country {
  isoCode: string;
  postalPattern: string;
  defaultCurrency: string;
  polDivOne: string;
  polDivThree: string;
  postalCode: string;
}

export interface GetAllCountries {
  code: number;
  status: string;
  response: {
    country: Country[];
  };
}

export interface GetAllTimezones {
  code: number;
  status: string;
  response: string[];
}

export interface LinkedSite {
  id: number;
  code: string;
  name: string;
  slic: string;
}

export interface GetLinkedSitesByGroup {
  code: number;
  status: string;
  response: {
    locations: LinkedSite[];
  };
}

export interface PostLocationProfileResponse {
  code: number;
  status: string;
  response: LocationProfile;
}
interface LocationProfileIndex {
  [index: string]:
    | LocationAddress
    | LocationGroup[]
    | string
    | number
    | boolean
    | undefined;
}

export interface LocationProfileDetails {
  address?: LocationAddress;
  id: number;
  locationCode: string;
  locationName: string;
  pkgSlic: string;
  hubSlic: string;
  mnemonic: string;
  region?: string;
  district?: string;
  latitude: string;
  longitude: string;
  locationSetup: string;
  messagingEnabled: boolean;
  gioEnabled: boolean;
  byodEnabled: boolean;
  idoType: string;
  apiKey: string;
  currency?: string;
  gmtTimeZone?: string;
  ospId?: string;
  dataRetentionDays?: string;
  locationType?: string;
  adlActive?: boolean;
  interceptsActive?: boolean;
  onRoadPickUpEnabled?: boolean;
  onRoadCheckTime?: string;
  safePlacePhotoEnabled?: boolean;
  hazmatEnabled?: boolean;
  centerSlicEnabled?: boolean;
  driverReleaseEnabled?: boolean;
  onCallPickupProvideReceipt?: boolean;
  fileUploadEnabled?: boolean;
  driverLoadVisibility?: boolean;
  handoverVisibility?: boolean;
  edwEtaApiOnlyVisibility?: boolean;
  gtsTimeCardEnabled?: boolean;
  gtsDriverSelected?: boolean;
  dataFeedType?: string;
  contractorId?: string;
  contractorName?: string;
  supGroupLocation?: string;
  supGroupDriver?: string;
  sendDataTime?: string;
  sendDataLocationTime?: string;
  sendDataDriverTime?: string;
  additionalTimeCardFeed?: boolean;
  additionalContractorId?: string;
  additionalContractorName?: string;
  additionalSupGroup?: string;
  additionalSendDataTime?: string;
  primaryName?: string;
  primaryEmail?: string;
  primaryPhone?: string;
  secondaryName?: string;
  secondaryEmail?: string;
  secondaryPhone?: string;
  leaveBuildingTime?: string;
  breakStart?: string;
  breakEnd?: string;
  breakDuration?: string;
  waitTimeDelivery?: string;
  waitTimePickup?: string;
  distanceUnits?: string;
  edwEnabled?: boolean;
  forecastCheckTime?: string;
  optimizationEnabled?: boolean;
  optimizedDeliveryOrder?: boolean;
  routeDeliveryOrder?: boolean;
  itineraryReordering?: boolean;
  followMyDeliveryEnabled?: boolean;
  forecastSmartScanEnabled?: boolean;
  trimbleDispatchPlanning?: boolean;
  startEndLocation?: string;
  vehicleType?: string;
  locationGroups?: LocationGroup[];
}
export type LocationProfile = LocationProfileIndex & LocationProfileDetails;

export interface LocationAddress {
  [index: string]: string | number | undefined | Country;
  id: number;
  version: number;
  customername: string;
  streetnumber: string;
  streetprefix: string;
  streetname: string;
  streetname2: string;
  streettype: string;
  streetsuffix: string;
  floor: string;
  suite: string;
  pd1: string;
  pd2: string;
  pd3: string;
  postalcode: string;
  countryId?: Country;
  isoCode?: string;
}

export interface GetLocationProfile {
  code: number;
  status: string;
  response: LocationProfile;
}

// Destructuring template for configuration form
export interface ConfigProperties {
  dataRetentionDays?: string;
  locationType?: string;
  messagingEnabled: boolean;
  gioEnabled: boolean;
  interceptsActive?: boolean;
  byodEnabled: boolean;
  driverReleaseEnabled?: boolean;
  safePlacePhotoEnabled?: boolean;
  adlActive?: boolean;
  hazmatEnabled?: boolean;
  onRoadPickUpEnabled?: boolean;
  onCallPickupProvideReceipt?: boolean;
  fileUploadEnabled?: boolean;
  centerSlicEnabled?: boolean;
  driverLoadVisibility?: boolean;
  handoverVisibility?: boolean;
  edwEtaApiOnlyVisibility?: boolean;
  supGroupLocation?: string;
  supGroupDriver?: string;
  sendDataLocationTime?: string;
  sendDataDriverTime?: string;
  contractorId?: string;
  contractorName?: string;
  additionalTimeCardFeed?: boolean;
  additionalContractorId?: string;
  additionalContractorName?: string;
  additionalSupGroup?: string;
  additionalSendDataTime?: string;
  edwEnabled?: boolean;
  itineraryReordering?: boolean;
  followMyDeliveryEnabled?: boolean;
  forecastSmartScanEnabled?: boolean;
  trimbleDispatchPlanning?: boolean;
}

// Destructuring template for configuration form
export interface IdoProperties {
  idoType: string;
  optimize: string;
  startEndLocation: string;
  locationEnd: string;
  leaveBuildingTime: string;
  vehicleType: string;
  breakStart: string;
  breakEnd: string;
  breakDuration: string;
  waitTimeDelivery: string;
  waitTimePickup: string;
  distanceUnits: string;
}

export interface UpdateLocationGroupPayload {
  code: string;
  name: string;
  id: number;
  version: number;
}

export interface UpdateLocationGroupResponse {
  response: string;
  code: number;
  status: string;
}

export interface AddLocationGroupPayload {
  code: string;
  name: string;
}

export interface AddLocationGroupResponse {
  response: string;
  code: number;
  status: string;
}
