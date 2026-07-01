import {
  CustomerConfigurations,
  EquipmentHandling,
  ExternalSystems,
  GslConfigurations,
  TopSection,
} from './location-config.model';

export interface CurrentLocation {
  groupCode: string;
  location?: LocationProfile;
}

export interface LocationGroup {
  [index: string]: string | number | boolean | null;
  id: number;
  version: number;
  code: string;
  name: string;
  siteCount: number;
}

export interface GetLocationGroups {
  code: number;
  status: string;
  response: LocationGroup[];
}

export interface Location {
  id: number;
  locationCode: string;
  locationName: string;
  portCode: string;
  pkgSlic: string;
  country: string;
  region: string;
  district: string;
  timeZone: string;
  locationGroups: string[];
  hasApiKey: boolean;
  messaging: string | boolean;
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
  unit: 'I' | 'M';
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
  response: { itemLabel: string; itemValue: string }[];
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
    linkedSitesPerGroup: LinkedSite[];
  };
}

export interface GetLocationProfile {
  code: number;
  status: string;
  response: LocationProfile;
}

export interface PostLocationProfileResponse {
  code: number;
  status: string;
  response: LocationProfile;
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

export interface LocationProfile {
  locationDetails: LocationDetails;
  locationGroups: LocationGroup[];
  configurations: Configurations;
}

export interface LocationDetails {
  id?: number;
  code: string;
  name: string;
  slic?: string | null;
  portCode?: string | null;
  pkgSlic?: string | null;
  billingPortCode?: string | null;
  region: string;
  district: string;
  opsysId?: string | null;
  cisDest?: string | null;
  country: Country;
  primaryEmail?: string | null;
  secondaryEmail?: string | null;
  timeZone: string;
  autoLink?: boolean;
}

export interface Configurations {
  topSection: TopSection;
  gslConfigurations: GslConfigurations;
  customerConfigs: CustomerConfigurations;
  equipmentHandling: EquipmentHandling;
  externalSystems: ExternalSystems;
}
