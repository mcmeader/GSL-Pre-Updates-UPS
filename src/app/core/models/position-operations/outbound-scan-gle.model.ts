export interface GleLoadsRequest {
  uldNumber: string;
  uldType: string;
  sealNumber?: string;
  loadKey: string;
  loadChart?: string;
  movement?: string;
  uldCount?: string;
  pkgCount?: string;
  loadCreateDate: string;
  originSort: string;
  childLoads: [];
  sortDate: string;
  sortCode: string;
  belt: string;
  bay: string;
}

export interface GleLoadsResponse {
  code: number;
  status: string;
  response: UpdateGleLoad;
}

export interface UpdateGleLoad {
  sortDate: string;
  sortCode: string;
  belt: string;
  bay: string;
  uloId: number;
  equipmentNumber: string;
  sealNumber: string;
  equipmentType: string;
  loadKeys: FlatLoadKey[];
  movement?: string;
  loadChart?: string;
}

export interface FlatLoadKey {
  name: string;
  origCountry: string;
  origSlic: string;
  origPortcode: string;
  origSortcode: string;
  origSortQual: string;
  discriminator: string;
  destCountry: string;
  destSlic: string;
  destPortcode: string;
  destSortcode: string;
  destSortQual: string;
  srvLevel: string;
  mvmtType: string;
  mvmtNum: string;
  loadChart: string;
  procCountry: string;
  procSlic: string;
  procPortcode: string;
  procSortcode: string;
  preference: string;
  scanType: string;
  selectedLoadName: string;
  loadType: string;
  procSortQual: string;
  flowType: string;
  carryover: boolean;
  bulk: boolean;
  usps: boolean;
  descrim: string;
  disposition: string;
  pkglocrole: string;
}
export interface UpdateGleLoadRequest {
  sortDate: string;
  sortCode: string;
  belt: string;
  bay: string;
  uloId: number;
  equipmentNumber: string;
  equipmentType: string;
  selectedLoad: string;
  loadType: string;
  origCountry: string;
  origSlic: string;
  origPortcode: string;
  origSortcode: string;
  destCountry: string;
  destSlic: string;
  destPortcode: string;
  destSortcode: string;
  srvLevel: string;
  procCountry: string;
  procSlic: string;
  procSortcode: string;
  preference: string;
  scanType: string;
  flowType: string;
  sealNumber?: string;
  origSortQual: string;
  destSortQual: string;
  loadChart: string;
  mvmtNum?: string;
  mvmtType?: string;
  procPortcode: string;
}

export interface UpdateGleLoadResponse {
  code: number;
  status: string;
  response: unknown;
}
