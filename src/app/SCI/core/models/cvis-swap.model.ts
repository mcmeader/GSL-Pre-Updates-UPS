export interface CvisSwap {
  id: number;
  active: boolean;
  effective: string; //'2013-09-22'
  expires: string; //'2040-09-17'
  name: string;
  mon: boolean;
  tue: boolean;
  wed: boolean;
  thu: boolean;
  fri: boolean;
  sat: boolean;
  sun: boolean;
  origCode: string;
  origSort: string;
  destSlic: string;
  destSort: string;
  service: string;
  swapSlic: string;
  swapSort: string;
  swapService: string;
  monLcd: number;
  tueLcd: number;
  wedLcd: number;
  thuLcd: number;
  friLcd: number;
  satLcd: number;
  sunLcd: number;
  swapPkgLocRole: string | null;
}

export interface GetAllCvisSwapsResponse {
  code: number;
  status: string;
  response: {
    listOfCvisSwap: CvisSwap[];
  };
}

export interface DeleteCvisSwapResponse {
  code: number;
  status: string;
  message: string;
  errors: [
    {
      code: number;
      field: string;
      message: string;
    },
  ];
  response: {};
}
