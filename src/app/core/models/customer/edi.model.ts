export interface GetEdiResponse {
  code: number;
  status: string;
  response: {
    reprocessEDIs: ReprocessEDI[];
  };
}

export interface EditReprocessEDIResponse {
  code: number;
  status: string;
  response: string;
}

export type ReprocessEDI = {
  processingTime: string;
  equipmentNumber: string;
  originSort: string;
  destinationMnemonic: string;
  destinationSort: string;
  error: string;
  id: number;
  scanMsgTxt: string;
};
