import { Operations } from '../admin/operations.model';
import { ApiResponse } from '../common/api.common.model';

export interface ArriveResponse extends ApiResponse {
  response: {
    arriveLoads: Operations[];
  };
}

export interface CreateArriveLoadRequest extends ManualLoad {}

export interface ManualLoad {
  origCC: string;
  origSlic: string;
  origSort: string;
  destCC: string;
  destSLIC: string;
  destSort: string;
  equipmentNumber: string;
  equipmentType: string;
  sortDate: string;
  loadServiceLevel: string;
  arrivalTime: string;
  localTime: string;
  time?: string;
}

export interface ArriveManualLoadResponse extends ApiResponse {
  status: string;
  deviceStatus: string;
}

export interface CreatedManualLoad {
  equipmentNumber: string;
  equipmentType: string;
  destCC: string;
  destSlic: string;
  sortDate: string;
  destSort: string;
  serviceLevel: string;
  domLoadId: string;
  arrDep: boolean;
  arrDepDate: string;
  translatedCode: string;
}

export interface ArriveLoad extends Operations {
  sortDate: string;
  arrivalTime: string;
  thelist: string;
}

export interface ArriveLoadResponse extends ApiResponse {}

export interface ArriveDepartUldTypeResponse extends ApiResponse {
  response: ArriveDepartUldType[];
}
export interface ArriveDepartUldType {
  code: string;
  fulltext: string;
  arriveable: boolean;
  departable: boolean;
}
