import { TestBed } from '@angular/core/testing';

import { formatDate } from '@angular/common';
import {
  HttpErrorResponse,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';
import { MOCK_EDIT_ON_DEMAND_PICKUP_REQUEST } from 'src/app/components/operations/pickup-assignment/pickup/on-demand-pickup/on-demand-pickup.constants';
import {
  MOCK_ONDEMAND_PICKUP_DATA,
  MOCK_SCHEDULED_PICKUP_DATA,
} from 'src/app/components/operations/pickup-assignment/pickup/pickup.constants';
import { MOCK_SCHEDULED_PICKUP_REQUEST } from 'src/app/components/operations/pickup-assignment/pickup/scheduled-pickup/scheduled-pickup.constants';
import {
  AddOnDemandPickupRequest,
  OnDemandPickupResponse,
} from '../../../models/operations/operations-on-demand-pickup.model';
import {
  AssignReassignRequest,
  ValidateAddressRequest,
} from '../../../models/operations/operations-pickup.model';
import { ScheduledPickupResponse } from '../../../models/operations/operations-scheduled-pickup.model';
import { CommonUtils } from '../../../utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { PickupAssignmentsService } from './pickup-assignments.service';

describe('PickupAssignmentsService', () => {
  let service: PickupAssignmentsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        PickupAssignmentsService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'lockUpdateLoadingModal',
          ]),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    service = TestBed.inject(PickupAssignmentsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getOnDemandPickups', () => {
    it('should get on Demand Pickup Details', () => {
      service
        .getOnDemandPickups('TEST', '123')
        .subscribe((event: OnDemandPickupResponse) => {
          expect(event).toEqual(MOCK_ONDEMAND_PICKUP_DATA);
        });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }get-ondemand-pickup?locationCode=${'TEST'}&orderNumber=${'123'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_ONDEMAND_PICKUP_DATA.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }get-ondemand-pickup?locationCode=${'TEST'}&orderNumber=${'123'}`;
      service.getOnDemandPickups('TEST', '123').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Operations Service: Get On Demand Pickups',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getScheduledPickups', () => {
    it('should get Scheduled Pickup Details', () => {
      service
        .getScheduledPickups('TEST', '123', 1)
        .subscribe((event: ScheduledPickupResponse) => {
          expect(event).toEqual(MOCK_SCHEDULED_PICKUP_DATA);
        });
      const request = httpMock.expectOne(
        `${
          service.baseUrl
        }get-schedule-pickup?locationcode=${'TEST'}&shippernumber=${'123'}&id=${'1'}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: MOCK_SCHEDULED_PICKUP_DATA.response,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }get-schedule-pickup?locationcode=${'TEST'}&shippernumber=${'123'}&id=${'1'}`;
      service.getScheduledPickups('TEST', '123', 1).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Operations Service: Get Scheduled Pickups',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('editOnDemandPickup', () => {
    it('should edit on demand pickups', () => {
      service
        .editOnDemandPickup(MOCK_EDIT_ON_DEMAND_PICKUP_REQUEST, 'NLHEE')
        .subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}edit-ondemand-pickup`,
      );
      expect(request.request.method).toBe('PUT');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}edit-ondemand-pickup`;
      service
        .editOnDemandPickup(MOCK_EDIT_ON_DEMAND_PICKUP_REQUEST, 'NLHEE')
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            new HttpErrorResponse({
              error: 'test',
              url: url,
              status: 400,
              statusText: 'Bad Request',
            }),
            400,
            'Operation Service: Edit On Demand Pickup',
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('saveScheduledPickup', () => {
    it('should save scheduled pickups', () => {
      service
        .saveScheduledPickup(MOCK_SCHEDULED_PICKUP_REQUEST, 'NLHEE')
        .subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}save-schedule-pickup?locationCode=NLHEE`,
      );
      expect(request.request.method).toBe('PUT');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}save-schedule-pickup?locationCode=NLHEE`;
      service
        .saveScheduledPickup(MOCK_SCHEDULED_PICKUP_REQUEST, 'NLHEE')
        .subscribe(() => {
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            new HttpErrorResponse({
              error: 'test',
              url: url,
              status: 400,
              statusText: 'Bad Request',
            }),
            400,
            'Operation Service: Save Scheduled Pickup',
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('assignUnassign', () => {
    const assignReassignRequest: AssignReassignRequest = {
      ondemandPickup: [
        {
          orderNumber: '12343',
          route: '123',
        },
      ],
    };
    it('should assign reassign routes', () => {
      service.assignReassign(assignReassignRequest, 'NLHEE').subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}assign-reassign`);
      expect(request.request.method).toBe('PUT');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}assign-reassign`;
      service.assignReassign(assignReassignRequest, 'NLHEE').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Operation Service: Assign Re-assign',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getAllPickups', () => {
    const date = formatDate(new Date(), 'mm-dd-yyyy', 'en-US');
    it('should get all pickups based on date and location code', () => {
      service.getAllPickups(date, 'NLHEE').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}get-all-pickups?locationcode=NLHEE&date=${date}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
  });
  describe('validateAddress', () => {
    it('should validate address on given location code', () => {
      service
        .validateAddress({} as ValidateAddressRequest, 'NLHEE')
        .subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}validate-address`);
      expect(request.request.method).toBe('POST');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
  });

  describe('addOnDemandPickup', () => {
    it('should add demand pickup on given location code', () => {
      service
        .addOnDemandPickup({} as AddOnDemandPickupRequest, 'NLHEE')
        .subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}addondemandpickup`);
      expect(request.request.method).toBe('POST');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
  });
});
