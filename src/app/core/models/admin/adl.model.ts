export interface GetAllAdls {
  response: {
    adlOverview: AdlDetails[];
  };
}

export interface GetAllAdlDetails {
  response: {
    adlDetails: AdlDetails[];
  };
}

export interface AdlDetails {
  loop: string;
  adls: AdlDetail[];
}

export interface AdlDetail {
  id: string;
  name: string;
  uapPublicId: string;
  hoursOfOperation: string;
  phoneNumber: string;
  uapStatus: string;
  streetName: string;
  city: string;
  province: string | null;
  postalCode: string;
  country: string | null;
  longitude: string | number;
  latitude: string | number;
  proximityRadius: string | number;
  daysClosed: string | null;
  adlIndicators: AdlIndicators;
  streetType: string | null;
  streetNumber: string | null;
  svcOffCode: string | null;
  canCollectFunds: string | null;
}

export interface AdlIndicators {
  indicator1: string;
  indicator2: string;
  indicator3: string;
  indicator4: string;
  indicator5: string;
  indicator6: string;
  indicator7: string;
  indicator8: string;
  indicator9: string;
  indicator10: string;
  indicator11: string;
  indicator12: string;
  indicator13: string;
  indicator14: string;
  indicator15: string;
}

export interface Adl {
  id: string;
  name: string;
}

export interface GetAllUAPs {
  response: {
    uapLocations: UapLocation[];
  };
}

export interface UapLocation {
  code: string; // this prop is not needed by UapLocation, however because two column form couples typing for this with
  // LocationGroup during data-sorting... it is needed so that 'code' can be referenced by the same sorting function
  // and can be used the same way as the property 'name' which is shared by both.
  uapPublicId: string;
  name: string;
  insertTime?: Date;
  updateTime?: Date;
  uapStatus: string | null;
  streetNumber?: string;
  streetPrefix?: string;
  streetName?: string;
  streetType?: string;
  streetSuffix?: string;
  floor?: string;
  suite?: string;
  city?: string;
  postalCode1?: string;
  postalCode2?: string;
  phoneNumber?: string;
  state?: string;
  country?: string;
  centerSlic?: string;
  facilitySlic?: string;
  daysClosed?: string;
  hoursOfOperation?: string;
  urbanization?: boolean;
  effectiveDate?: Date;
  svcOffCode?: string;
  codSvcTypeCode?: string;
  timeZone?: string;
  upsAcctNumber?: string;
  capacity?: string;
  businessType?: string;
}

export interface UpdateAdlBody {
  uapPublicId: string;
  route: string;
  name: string;
  assign: boolean;
}
