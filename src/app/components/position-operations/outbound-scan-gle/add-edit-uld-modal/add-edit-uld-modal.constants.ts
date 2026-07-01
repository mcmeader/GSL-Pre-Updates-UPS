import {
  GleLoad,
  OpenULORequest,
  OpenULOResponse,
} from 'src/app/core/models/position-operations/outbound-gle.model';

export const MOCK_OPEN_NEW_ULO_REQUEST: OpenULORequest = {
  sortDate: '2025-01-02',
  loadKey: {
    origin: {
      country: 'CA',
      slic: '123',
      portCode: '12',
      sortCode: 'L',
      qualifier: '1212',
    },
    destination: {
      country: 'CA',
      slic: '1212',
      portCode: 'VW',
      sortCode: 'L',
      qualifier: '1212',
    },
    processing: {
      country: 'CA',
      slic: '1232',
      portCode: 'WE',
      sortCode: 'L',
      qualifier: '1212',
    },
    uld: {
      type: 'TEST',
      number: 'TEST12345',
      seal: 'TEST',
    },
    service: 'string',
    packageLocationRole: 'string',
    disposition: 'string',
    scanType: 'string',
    loadChart: 'string',
    movement: {
      mvmtNum: 'string',
      mvmtType: 'string',
      departs: 'string',
      arrives: 'string',
      mvmtSecurityDesignation: 'string',
      mvmtDesignation: 'string',
    },
    dataCapture: true,
    usps: true,
    carryOver: true,
    bulk: true,
    loadType: 'string',
    loadDescription: 'string',
    flowType: 'string',
    loadName: 'string',
    position: {
      belt: 'string',
      bay: 'string',
      smallSort: true,
    },
    upsPremier: true,
    discriminator: '',
  },
};

export const MOCK_OPEN_NEW_ULO_RESPONSE: OpenULOResponse = {
  code: 0,
  status: 'string',
  message: 'string',
  errors: [
    {
      code: 0,
      field: 'string',
      message: 'string',
      trackingNumber: 'string',
    },
  ],
  deviceStatus: 'string',
  response: {} as GleLoad,
};
