export interface ApiResponse {
  code: number;
  message: string;
}

export type ApiErrorResponse = ApiResponse;

export interface ApiStatusResponse {
  code: number;
  status: string;
}
