import { ApiResponse } from '../common/api.common.model';

export interface CrossReferenceRequest {
  trackNo: string;
  altTrackNo: string;
}

export interface CrossReferenceResponse extends ApiResponse {
  status: string;
}
