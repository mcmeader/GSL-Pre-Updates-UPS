import { LoadKey } from './outbound-gle.model';

export interface ActiveCarryOverLoadsResponse {
  code: number;
  status: string;
  response: {
    carryOverLoads: ActiveCarryOverLoads[];
  };
}

export interface CloseActiveCarryOverLoadsResponse {
  code: number;
  status: string;
  response: BagLinkDetails[];
}

export interface BagLinkDetails {
  bag: string;
  loadName: string;
}

export interface ActiveCarryOverLoads {
  id: number;
  uldNumber: string;
  loadKey: string;
  uldCount: string;
  pkgCount: string;
  loadCreateDate: string;
  origSort: string;
  uldType: string;
  childLoads: ActiveCarryOverLoads[];
  sealNumber?: string;
  loadChart?: string;
  movement?: string;
  loadKeyresponse?: LoadKey;
}

export type UldCountModalData = ActiveCarryOverLoads & {
  selectedUldNumberIndex: number | null;
  smartBag?: boolean;
};

export interface CloseActiveCarryOverLoadsRequest {
  uldNumber: string;
  uldCount: string;
  pkgCount: string;
  origSort: string;
  loadKey: string;
  loadCreateDate: string;
  childLoads: ActiveCarryOverLoads[];
  uldType: string;
  sealNumber?: string;
  loadChart?: string;
  movement?: string;
  pctFull: string;
  closeDate: string;
  time: string;
  smartBagCheck?: boolean;
  autoLinkAndClose?: boolean;
  id?: number;
}
