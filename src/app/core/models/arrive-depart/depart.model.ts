import { Operations } from '../admin/operations.model';
import { ApiResponse } from '../common/api.common.model';
import { ManualLoad } from './arrive.model';

export type DepartManualLoadForm = Omit<ManualLoad, 'arrivalTime'> & {
  departTime: string;
};
export interface DepartManualLoadRequest extends DepartManualLoadForm {}
export interface DepartManualLoadResponse extends ApiResponse {
  status: string;
  deviceStatus: string;
}

export interface Depart extends Operations {
  departDate: string;
  departTime: string;
  theList: string;
  localTime: string;
}

export interface DepartLoadsResponse extends ApiResponse {
  response: {
    departLoads: DepartLoads[];
  };
}
export interface DepartLoads extends Operations {
  departDate: string;
}

export interface DepartLoadRequest {
  id: number;
  uldNumber: string;
  uldType: string;
  loadCreateDate: string;
  destCC: string;
  destSLIC: string;
  destSort: string;
  serviceLevel: string;
  departTime: string;
  departDate: string;
}

export interface DepartLoadResponse extends ApiResponse {}
