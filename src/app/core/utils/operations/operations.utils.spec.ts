import { TestBed } from '@angular/core/testing';

import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import {
  MOCK_OPERATION_ROUTE_DETAILS,
  MOCK_OPERATION_ROUTE_DETAILS_NO_PACKAGE,
} from 'src/app/components/operations/pickup-assignment/pickup-assignment.constants';
import {
  MOCK_CREATE_DELIVERY_REQUEST,
  MOCK_CREATE_PICKUP_REQUEST,
} from 'src/app/components/operations/route-summary/route-details/add-operations-stop/add-operations-stop.constants';
import { OperationsUtils } from './operations.utils';

describe('OperationsUtils', () => {
  let utils: OperationsUtils;
  const tableData = {
    index: 0,
    displayStop: true,
    type: 'PS',
    id: 1,
    density: 'COMMERCIAL',
    cosignee: 'Micheal Scott',
    address: '222 Jim',
    city: 'Scranton',
    postal: '12345',
    stopDate: new Date('01/01/2022'),
    completionTime: '00:00',
    trackingNumber: '123',
    scanCode: 'FS',
    description: '',
    amtDue: '12',
    amtCollected: '12',
    eta: 'whatever',
    commitTime: '01:01',
    isStopComplete: true,
    shipperNumber: '123456',
    province: 'ON',
    position: 0,
    scancodeDesc: 'true',
    infoNotice: '',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({ schemas: [CUSTOM_ELEMENTS_SCHEMA] });
    utils = TestBed.inject(OperationsUtils);
  });

  it('should be created', () => {
    expect(utils).toBeTruthy();
  });

  describe('createDetailsTable', () => {
    it('should create details table', () => {
      const result = utils.createDetailsTable([MOCK_OPERATION_ROUTE_DETAILS]);
      expect(result).toEqual([tableData]);
    });

    it('should create details table without packagedetails', () => {
      const result = utils.createDetailsTable([
        MOCK_OPERATION_ROUTE_DETAILS_NO_PACKAGE,
      ]);
      expect(result).toEqual([
        {
          index: 0,
          displayStop: true,
          type: 'PS',
          id: 1,
          density: 'COMMERCIAL',
          cosignee: 'Micheal Scott',
          address: '222 Jim',
          city: 'Scranton',
          postal: '12345',
          stopDate: new Date('01/01/2022'),
          completionTime: '00:00',
          trackingNumber: '',
          scanCode: '',
          description: '',
          amtDue: '',
          amtCollected: '',
          eta: '',
          commitTime: '',
          isStopComplete: true,
          shipperNumber: '',
          province: 'ON',
          prn: '1',
          infoNotice: '',
        },
      ]);
    });

    describe('getSelectedRoute', () => {
      it('should get the selected route', () => {
        const result = utils.getSelectedRoute(MOCK_OPERATION_ROUTE_DETAILS, [
          tableData,
        ]);
        expect(result).toBeTruthy();
      });
    });

    describe('editStop', () => {
      it('should edit the given stop for Pickup Stop', () => {
        const resultedTable = utils.editStop(MOCK_CREATE_PICKUP_REQUEST, [
          tableData,
        ]);

        expect(resultedTable[0].id).toEqual(tableData.id);
      });

      it('should edit the given stop for Delivery Stop', () => {
        const resultedTable = utils.editStop(MOCK_CREATE_DELIVERY_REQUEST, [
          tableData,
        ]);

        expect(resultedTable[0].id).toEqual(tableData.id);
      });
    });

    describe('getUniqueRoutes', () => {
      it('should filter the routes to obtain unique route', () => {
        const result = utils.getUniqueValues('123', 0, ['123', '1234', '123']);
        expect(result).toBe(true);
      });
    });
  });
});
