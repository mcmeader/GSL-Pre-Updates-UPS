import { ApiStatusResponse } from './common/api.common.model';

export interface SortCodeResponse extends ApiStatusResponse {
  response: {
    sortCodes: SortCodes[];
  };
}

export interface SortCodes {
  sorttype: string;
}
