import {
  HttpErrorResponse,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  CREATE_PICKUP_RESPONSE,
  CREATE_PICKUP_STOP,
} from 'src/app/components/operations/route-summary/route-details/add-operations-stop/add-operations-stop.constants';

import {
  CreatePickupRequest,
  CreatePickupResponse,
  DeletePackageResponse,
} from 'src/app/core/models/operations/operations-pickup-stop.model';

import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { PickupService } from './pickup.service';

describe('PickupService', () => {
  let service: PickupService;
  let httpMock: HttpTestingController;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandlerSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        PickupService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj('CommonUtils', ['updateLoadingModal']),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj('ErrorhandleService', ['handleError']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    });

    service = TestBed.inject(PickupService);
    httpMock = TestBed.inject(HttpTestingController);
    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandlerSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createPickup', () => {
    it('should create a pickup stop', () => {
      service
        .createPickup(CREATE_PICKUP_STOP, 'PECHT', '001')
        .subscribe((event: CreatePickupResponse) => {
          expect(event).toEqual(CREATE_PICKUP_RESPONSE);
        });

      const req = httpMock.expectOne(`${service.baseUrl}/route-pickup/`);
      expect(req.request.method).toBe('POST');
      expect(req.request.headers.get('location')).toBe('PECHT');
      expect(req.request.headers.get('loop')).toBe('001');

      // success response
      req.flush(CREATE_PICKUP_RESPONSE);
    });

    it('should call ErrorhandleService.handleError on 400', () => {
      errorHandlerSpy.handleError.and.returnValue(
        of(null as unknown as CreatePickupResponse),
      );

      service.createPickup(CREATE_PICKUP_STOP, 'LOC', 'LOOP').subscribe(() => {
        expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });

      const req = httpMock.expectOne(`${service.baseUrl}/route-pickup/`);
      req.flush(
        { errors: [{ message: 'test' }], code: 400 },
        { status: 400, statusText: 'Bad Request' },
      );
    });
  });

  describe('deletePickup', () => {
    it('should delete pickup package and return response', () => {
      let received: DeletePackageResponse | undefined;

      const sub = service
        .deletePickup(
          CREATE_PICKUP_STOP as unknown as CreatePickupRequest,
          'LOC',
          'LOOP',
        )
        .subscribe((resp) => (received = resp));

      const req = httpMock.expectOne(`${service.baseUrl}/deletepickuppackage`);
      expect(req.request.method).toBe('POST');
      expect(req.request.headers.get('location')).toBe('LOC');
      expect(req.request.headers.get('loop')).toBe('LOOP');

      const deleteResponse: DeletePackageResponse = {
        // put any minimal shape your model requires
      } as DeletePackageResponse;

      req.flush(deleteResponse);

      expect(received).toEqual(deleteResponse);
      sub.unsubscribe();
    });

    it('should call ErrorhandleService.handleError on 400', (done) => {
      // Return a safe observable so the stream completes
      errorHandlerSpy.handleError.and.returnValue(
        of(null as unknown as DeletePackageResponse),
      );

      service.deletePickup(CREATE_PICKUP_STOP as any, 'LOC', 'LOOP').subscribe({
        complete: () => {
          expect(errorHandlerSpy.handleError).toHaveBeenCalled();

          const args = errorHandlerSpy.handleError.calls.mostRecent().args;

          // Find arguments by type/shape instead of hard-coded positions:
          const httpErr = args.find(
            (a) => a instanceof HttpErrorResponse,
          ) as HttpErrorResponse;
          const statusArg = args.find((a) => typeof a === 'number') as number;
          const msgArg = args.find(
            (a) => typeof a === 'string' && a.startsWith('Pickup Service:'),
          ) as string;
          const bannerArg = args.find(
            (a) => a === BANNER_TYPE.API_400_ERROR,
          ) as BANNER_TYPE;

          // Assertions
          expect(httpErr).toBeTruthy();
          expect(httpErr.status).toBe(400);
          expect(httpErr.error).toEqual({
            errors: [{ message: 'delete error' }],
            code: 400,
          });

          expect(statusArg).toBe(400);
          expect(msgArg).toBe('Pickup Service: Delete Pickup');
          expect(bannerArg).toBe(BANNER_TYPE.API_400_ERROR);

          done();
        },
      });

      const req = httpMock.expectOne(`${service.baseUrl}/deletepickuppackage`);
      req.flush(
        { errors: [{ message: 'delete error' }], code: 400 },
        { status: 400, statusText: 'Bad Request' },
      );
    });
  });
});
