export interface GroupCodExtractRequest {
  groupcode: string;
  turnedindate: string;
}

export interface GroupCodExtractResponse {
  response: {
    instance: GroupCodExtract[];
  };
}

export interface GroupCodExtract {
  codSubmitDate: string | null;
  stopType: string;
  trackingNumber: string;
  shipperNumber: string;
  locationCode: string;
  loop: string;
  locationSlic: string;
  paymentType: string | null;
  codSubmitAmount: string | null;
  stopDate: string; // MM-dd-YYYY
}
