import { ApiStatusResponse } from '../common/api.common.model';

export interface MovementsResponse extends ApiStatusResponse {
  response: {
    mvmts: Movements[];
  };
}
export interface Movements {
  mvmtNumber: string;
  mvmtType: string;
  arriveDate: string;
  departDate: string;
  loc: string;
}

export interface CloseMovementsResponse extends ApiStatusResponse {
  response: string;
}
