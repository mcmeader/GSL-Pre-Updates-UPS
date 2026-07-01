export interface CODReconcileRequest {
  locationcode: string;
  loop: string;
}

export interface CODReconcileResponse {
  response: {
    codReconcile: CODReconcile[];
  };
}
export interface EditCODReconcileRequest {
  codReconcile: CODReconcile[];
}

export interface EditCODReconcileResponse {
  code: number;
  status: string;
  message: string;
}

export interface CODReconcile {
  stopId: number;
  position: number;
  stopDate: string; // MM-dd-YYYY
  trackingNo: string;
  loop: string;
  locationCode: string;
  shipper: string;
  pmntAmount: number;
  pmntCurrency: string;
  pmntType: string;
  stopType: string;
  codTurninAmount: number | null;
  codTurninCurrency?: string | null;
  codTurninDate: string | null;
  codTurninComments: string | null;
}
