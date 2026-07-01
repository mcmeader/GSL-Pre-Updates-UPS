export interface GetAddressBookResponse {
  code: number;
  status: string;
  response: AddressBook[];
}

export interface SaveAddressBookResponse {
  code: number;
  status: string;
  message: string;
}

export interface SaveAddressbookRequest {
  route: string;
  customername: string;
  streetnumber: string;
  streetprefix?: string;
  streetname: string;
  streettype?: string;
  streetsuffix?: string;
  floor: string;
  suite: string;
  pd1: string;
  pd2: string;
  pd3?: string;
  postalcode: string;
  country: string;
}

export interface AddressBook {
  customerId: number;
  locationId: number;
  loop: string;
  addressId: number;
  customername: string;
  streetnumber: string;
  streetname: string;
  pd1: string;
  pd2: string;
  postalcode: string;
  isocode: string;
  poldivoneflag: string;
  poldivthreeflag: string;
  postalcodeflag: string;
  postalpattern: string;
  floor?: string;
  suite?: string;
}
