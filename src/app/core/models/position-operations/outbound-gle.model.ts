import { AddScanToULDAction } from '../../enums/outbound-scan-gle.enum';
import { FlatLoadKey } from './outbound-scan-gle.model';

export interface GetOutboundGLEResponse {
  code: number;
  status: string;
  message?: string;
  errors?: [
    {
      code: number;
      field: string;
      message: string;
      trackingNumber: string;
    },
  ];
  deviceStatus: string;
  response: {
    ulos: ULO[];
  };
}

export interface ULO {
  id: number;
  sortDate: string;
  uldCount: number;
  losseCount: number;
  parentUld: string;
  loadKey: {
    discriminator: string;
    origin: {
      country: string;
      slic: string;
      portCode: string;
      sortCode: string;
      qualifier?: string;
    };
    destination: {
      country: string;
      slic: string;
      portCode: string;
      sortCode: string;
      qualifier?: string;
    };
    processing: {
      country: string;
      slic: string;
      portCode: string;
      sortCode: string;
      qualifier?: string;
    };
    uld: {
      type: string;
      number: string;
      seal: string;
    };
    service: string;
    packageLocationRole: string;
    disposition: string;
    scanType: string;
    loadChart: string;
    movement: {
      mvmtNum: string;
      mvmtType: string;
      departs?: string;
      arrives?: string;
      mvmtSecurityDesignation?: string;
      mvmtDesignation?: string;
    };
    dataCapture: boolean;
    usps: boolean;
    carryOver: boolean;
    bulk: boolean;
    loadType: string;
    loadDescription: string;
    flowType: string;
    loadName: string;
    position: {
      location: string;
      belt: string;
      bay: string;
      smallSort: boolean;
    };
    upsPremier: boolean;
    seal: string;
  };
  userName: string;
  sealnumber: string;
  origsort: string;
  loadchart: string;
  mvmtnum: string;
}

export interface GetGleLoadsResponse {
  code: number;
  status: string;
  deviceStatus?: string;
  response: {
    bay: string;
    belt: string;
    sortCode: string;
    sortDate: string; //2025-06-15
    loadKeys: FlatLoadKey[];
    uloId?: number;
  };
}

export interface GleLoad {
  id: number;
  changeId: number;
  planType: {
    mnemonic: string;
    priority: number;
  };
  name: string;
  active: boolean;
  effective: string; //'2number24-12-23T15:55:41.915Z'
  expires: string; //'2number24-12-23T15:55:41.915Z'
  daysOfTheWeek: {
    sunday: boolean;
    monday: boolean;
    tuesday: boolean;
    wednesday: boolean;
    thursday: boolean;
    friday: boolean;
    saturday: boolean;
  };
  loadKey: LoadKey;
  glsLoadInformation?: {
    planVersion: number;
    crossBorder: boolean;
    hasLoadContent: boolean;
    sortDate: string; //'2number24-12-23T15:55:41.915Z';
  };
  allowedServices: string[];
  alternateLoadChart?: [
    {
      loadChart?: string;
      daysOfTheWeek?: {
        sunday?: boolean;
        monday?: boolean;
        tuesday?: boolean;
        wednesday?: boolean;
        thursday?: boolean;
        friday?: boolean;
        saturday?: boolean;
      };
    },
  ];
  sortDate?: string;
  sortTime?: string;
  pkgLocRole?: string;
  dataCaptReq: boolean;
}

export interface GetGleLoadsRequest {
  belt: string;
  bay: string;
  sortDate: string; //YYYY-DD-MM
  sortCode: string;
  newUld?: boolean;
}

export interface LoadKey {
  discriminator: string | undefined; //Domestic / International;
  origin: {
    country: string;
    slic: string;
    portCode: string;
    sortCode: string;
    qualifier: string;
  };
  destination: {
    country: string;
    slic: string;
    portCode: string;
    sortCode: string;
    qualifier: string;
  };
  processing: {
    country: string;
    slic: string;
    portCode: string;
    sortCode: string;
    qualifier: string;
  };
  uld: {
    type: string;
    number: string;
    seal: string;
  };
  service: string;
  packageLocationRole: string;
  disposition: string;
  scanType: string;
  loadChart: string;
  movement?: {
    mvmtNum: string;
    mvmtType: string;
    departs?: string;
    arrives?: string;
    mvmtSecurityDesignation?: string;
    mvmtDesignation?: string;
  };
  dataCapture?: boolean;
  usps: boolean;
  carryOver: boolean;
  bulk: boolean;
  loadType: string;
  loadDescription?: string;
  flowType: string;
  loadName: string;
  position?: {
    belt: string;
    bay: string;
    smallSort?: boolean;
  };
  upsPremier?: boolean;
}

// Open New ULO

export interface OpenULORequest {
  sortDate: string; //'2number24-12-24'
  loadKey: LoadKey;
}

export interface OpenULOResponse {
  code: number;
  status: string;
  message: string;
  errors: [
    {
      code: number;
      field: string;
      message: string;
      trackingNumber: string;
    },
  ];
  deviceStatus: string;
  response: GleLoad;
}

export interface OutboundScan {
  id: number;
  equipmentNumber: string;
  equipmentType: string;
  sealNumber: string;
  createSortDate: string;
  sort: string;
  loadName: string;
  loadChart: string;
  movement: string;
  parentUld: string;
  type: string;
  positionBelt: string;
  positionBay: string;
  sealControl?: string;
  uldCount?: number;
  losseCount?: number;
  rawUlo?: ULO;
}

export interface CloseULORequest {
  uloId: number;
  percentFull: number;
}

export interface CloseUloResponse {
  code: number;
  status: string;
  errors?: [
    {
      code: number;
      field: string;
      message: string;
      trackingNumber: string;
    },
  ];
}

export interface AddScanToULDRequest {
  events: ULOEvent[];
  ulo: {
    sortDate: string | undefined;
    loadKey: {
      discriminator: string;
      origin?: {
        country: string;
        slic: string;
        portCode: string;
        sortCode: string;
        qualifier?: string;
      };
      destination?: {
        country: string;
        slic: string;
        portCode: string;
        sortCode: string;
        qualifier?: string;
      };
      processing?: {
        country: string;
        slic: string;
        portCode: string;
        sortCode: string;
        qualifier?: string;
      };
      uld?: {
        type: string;
        number: string;
        seal: string;
      };
      service?: string;
      packageLocationRole?: string;
      disposition?: string;
      scanType?: string;
      loadChart?: string;
      movement?: {
        mvmtNum: string;
        mvmtType: string;
        departs?: string;
        arrives?: string;
        mvmtSecurityDesignation?: string;
        mvmtDesignation?: string;
      };
      dataCapture?: boolean;
      usps?: boolean;
      carryOver?: boolean;
      bulk?: boolean;
      loadType?: string;
      loadDescription?: string;
      flowType?: string;
      loadName?: string;
      position?: {
        location?: string;
        belt: string;
        bay: string;
        smallSort: boolean;
      };
      upsPremier?: boolean;
    };
    userName: string;
  };
  fileUpload: boolean;
}

export interface ULOEvent {
  action: AddScanToULDAction;
  inspectEvents?: {
    inspectSec1: boolean;
    inspectSec2: boolean;
    inspectUld: boolean;
    inspectSecDes: boolean;
    inspectCv: boolean;
    statusCheck: boolean;
    sortDateOffPlan: boolean;
    sortCodeOffPlan: boolean;
    loadChartOffPlan: boolean;
    notOnFile: boolean;
  };
  inspectContinueEvents?: {
    inspectSec1UserContinueLoad: boolean;
    inspectSec2UserContinueLoad: boolean;
    inspectUldUserContinueLoad: boolean;
    inspectSecDesUserContinueLoad: boolean;
    inspectCvUserContinueLoad: boolean;
    statusCheckUserContinue: boolean;
    localInterceptUserContinue: boolean;
    sortDateOffPlanContinue: boolean;
    sortCodeOffPlanContinue: boolean;
    loadChartOffPlanContinue: boolean;
    notOnFileContinue: boolean;
  };
  trackingNumber: string;
  hazmat?: boolean;
  dryIce?: boolean;
  dryIceAmount?: number;
  unitOfMeasure?: string;
}

export interface AddScanToULDResponse {
  code: number;
  status: string;
  message: string;
  errors: [
    {
      code: number;
      field: string;
      message: string;
      trackingNumber: string;
    },
  ];
  deviceStatus?: string;
  response: {
    pkgList?: Package[];
    accepted?: number;
    deviceName?: string;
    inspectLines?: string[];
    looseCount?: number;
    nonProcessed?: number;
    received?: number;
    rejected?: number;
    rejectedDueToInspect?: number;
    resultMessages?: string[];
    uldCount?: number;
  };
}

export interface Package {
  trackingNumber: string;
  loaded: boolean;
  message: string;
  hazmatResponse: {
    reasonCode?: string;
    message?: string;
    notAudited: boolean;
    notAllowed: boolean;
  };
  secDesCode: string;
  status: string;
  reason: string;
  statusMessage: string;
  flexMessage: string;
  inspectEvents: {
    inspectSec1: boolean;
    inspectSec2: boolean;
    inspectUld: boolean;
    inspectSecDes: boolean;
    inspectCv: boolean;
    statusCheck: boolean;
    sortDateOffPlan: boolean;
    sortCodeOffPlan: boolean;
    loadChartOffPlan: boolean;
    notOnFile: boolean;
  };
}
