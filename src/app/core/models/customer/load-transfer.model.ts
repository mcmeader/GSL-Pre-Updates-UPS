export interface LoadTransferResponse {
  code: number;
  status: string;
  deviceStatus?: string;
  response: {
    loads: LoadTransferData[];
  };
}
export interface LoadTransferData {
  data: {
    readonlyFields: {
      sortDate: string;
      loadName: string;
      id: number;
    };
    uldTransferFields: {
      newEquipNumber: string;
      newEquipType: string;
    };
    loadTransferFields: {
      destinationCountry: string;
      destinationSlic: string;
      destinationSort: string;
      serviceLevel: string;
    };
  };
  fromSciLoadsTable: boolean;
  parentLoad: string;
}

export interface ProcessLoadTransferResponse {
  code: number;
  status: string;
  deviceStatus?: string;
  response: string;
}

export interface LoadTransferRequest {
  data: {
    readonlyFields: {
      sortDate: string; //'2024-12-09'
      loadName: string;
      id: number;
    };
    uldTransferFields: {
      newEquipNumber: string;
      newEquipType: string;
    };
    loadTransferFields: {
      destinationCountry: string;
      destinationSlic: string;
      destinationSort: string;
      serviceLevel: string;
    };
  };
  fromSciLoadsTable: boolean;
  parentLoad: string;
}

export type LoadTransfer = {
  equipmentNumber: string;
  equipmentType: string;
  loadKey: string;
  parentUld: string;
  sortDate: string;
  originSort: string;
  equipmentNumberSecond: string;
  destCountry: string;
  destSlic: string;
  destSort: string;
  serviceLevel: string;
  id: number;
  fromSciLoadsTable: boolean;
};
