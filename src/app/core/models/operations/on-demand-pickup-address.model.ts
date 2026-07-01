export interface OnDemandPickupAddress {
  customerName: string;
  contactName: string;
  contact: string;
  streetAddress: string;
  prefix: string;
  streetName: string;
  suffix: string;
  streetType: string;
  suite: string;
  pickupLocation: string;
  floor: string;
  cityTown: string;
  province: string;
  postalCode: string;
  numberofPkgs: number;
  latLong?: string;
  slic: string;
  addressType?: string;
}

export interface CurrentPickupAddress {
  customerName: string;
  contactName: string;
  contact: string;
  streetAddress: string;
  prefix: string;
  streetName: string;
  suffix: string;
  streetType: string;
  suite: string;
  floor: string;
  cityTown: string;
  province: string;
  postalCode: string;
  latitude: string;
  longitude: string;
}
