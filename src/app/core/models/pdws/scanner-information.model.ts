import { ScannerDetails } from './site-configuration.model';

export interface ScannerInformationResponse {
  code: number;
  status: string;
  response: ScannerDetails;
}
