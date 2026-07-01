export interface ShipperConfig {
  id: number;
  shipperId: string;
  timeZoneID: string;
  code: string;
  origCountry: string;
  origSlic: string;
  origSort: string;
  destCountry: string;
  destSlic: string;
  destSort: string;
  srvLevel: string;
  pkgLocRole: string;
  disposition: string;
  belt: string;
  bay: string;
  uldType: string;
  pkgCapacity: number;
  destMnemonic: string;
  scanUser: string;
}
export interface ShipperConfigBundle {
  config: ShipperConfig;
  edit: boolean;
}
