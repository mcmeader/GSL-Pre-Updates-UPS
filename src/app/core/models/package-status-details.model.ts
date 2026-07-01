import { ApiStatusResponse } from './common/api.common.model';

export type PackageStatusDetails = {
  trackingNumber: string;
  reason: string;
  equipmentNumber: number;
  scanTime: string;
  destination: string;
  sortCode: string;
  equipmentType: string;
  movement: string;
  userId: string;
  loadChart: string;
  status: string;
  sortDate: string;
  loadKey: string;
  flex: string;
  childLoad: string;
};

export interface PackageStatusResponse extends ApiStatusResponse {
  deviceStatus: string;
  response: {
    intercept: boolean;
    localIntercept: boolean;
    msg: string;
    userName: string;
    scanDir: string;
    scanTime: string;
    loadKey: string;
    movement: string;
    status: string;
    uld: number;
    uldType: string;
    loadChart: string;
    smartValues: SmartValues;
    flex: string;
    tracknum: string;
    adrPoints: number;
    caPackageIndicator: string;
    hazMatIndicator: string;
    showDetails: boolean;
  };
}

export interface SmartValues {
  id: string;
  version: string;
  insertTime: string;
  updateTime: string;
  changeId: string;
  country: string;
  slic: string;
  trackNum: string;
  code: string;
  reason: string;
  msgName: string;
  flex0CommVeri: boolean;
  flex1HazMat: boolean;
  flex2Owgt: boolean;
  flex3sec: boolean;
  flex4SatDel: boolean;
  flex6Edi: boolean;
  flex8CooC: boolean;
  flex9CooT1: boolean;
  flex10CooT2: boolean;
  flex11Cons: boolean;
  flex12Gcc: boolean;
  flex13DocAud: boolean;
  flex14UnknShip: boolean;
  sortDate: string;
  intlsortCode: string;
  loadChart: string;
  childLoadChart: string;
  destCountry: string;
  destPostal: string;
  dryIceIndicator: boolean;
  hazMatIndicator: boolean;
  gioIndicator: boolean;
  packageDesignation: string;
  upsPremier: string;
  upsPremierIndicator: boolean;
  f: string;
  forceStatusCall: boolean;
  odcList: [];
  status: string;
  opsysEvents: [];
  currentStatusMultiList: [];
  currentStatusMultiListAsString: string;
  currentStatusMultiListOrdered: [];
}
