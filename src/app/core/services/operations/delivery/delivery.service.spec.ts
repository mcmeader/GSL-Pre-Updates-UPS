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
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  CREATE_DELIVERY_REQUEST,
  CREATE_DELIVERY_RESPONSE,
  DELETE_DELIVERY_RESPONSE,
  SERVICE_LEVEL_CODS_RESPONSE,
  VALIDATE_DELIVERY_PACKAGE_RESPONSE,
} from 'src/app/components/operations/route-summary/route-details/add-operations-stop/add-operations-stop.constants';
import {
  CreateDeliveryResponse,
  ServiceLevelCodsResponse,
  ValidateDeliveryPackageResponse,
} from 'src/app/core/models/operations/operations-delivery.model';
import { DeletePackageResponse } from 'src/app/core/models/operations/operations-pickup-stop.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { DeliveryService } from './delivery.service';

describe('DeliveryService', () => {
  let service: DeliveryService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DeliveryService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'updateLoadingModal',
            'updateBannerType',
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

    httpMock = TestBed.inject(HttpTestingController);
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    service = TestBed.inject(DeliveryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('createDelivery', () => {
    it('should create Pickup stop', () => {
      service
        .createDelivery(CREATE_DELIVERY_REQUEST)
        .subscribe((event: CreateDeliveryResponse) => {
          expect(event).toEqual(CREATE_DELIVERY_RESPONSE);
        });
      const request = httpMock.expectOne(`${service.baseUrl}/delivery/`);
      expect(request.request.method).toBe('POST');
      request.flush(CREATE_DELIVERY_RESPONSE);
      httpMock.verify();
    });

    it('should catchError when API return 400 error with invalid tracking number error message', () => {
      service.createDelivery(CREATE_DELIVERY_REQUEST).subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}/delivery/`);
      expect(request.request.method).toBe('POST');
      request.flush(
        {
          errors: [{}],
          code: 400,
        },
        {
          status: 400,
          statusText: 'Bad Request',
        },
      );
      httpMock.verify();
    });

    it('should catchError when API return 400 error with invalid shipper account error message', () => {
      service.createDelivery(CREATE_DELIVERY_REQUEST).subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}/delivery/`);
      expect(request.request.method).toBe('POST');
      request.flush(
        {
          errors: [{}],
          code: 400,
        },
        {
          status: 400,
          statusText: 'Bad Request',
        },
      );
      httpMock.verify();
    });

    it('should catchError when API return 400 error with scan code not be null error message', () => {
      service.createDelivery(CREATE_DELIVERY_REQUEST).subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}/delivery/`);
      expect(request.request.method).toBe('POST');
      request.flush(
        {
          errors: [{}],
          code: 400,
        },
        {
          status: 400,
          statusText: 'Bad Request',
        },
      );
      httpMock.verify();
    });

    it('should catchError when API return 400 error', () => {
      service.createDelivery(CREATE_DELIVERY_REQUEST).subscribe();
      const request = httpMock.expectOne(`${service.baseUrl}/delivery/`);
      expect(request.request.method).toBe('POST');
      request.flush(
        {
          errors: [{}],
          code: 400,
        },
        {
          status: 400,
          statusText: 'Bad Request',
        },
      );
      httpMock.verify();
    });
  });

  describe('deleteDelivery', () => {
    it('should delete package', () => {
      service
        .deleteDelivery(CREATE_DELIVERY_REQUEST, 'location1', 'loop1')
        .subscribe((event: DeletePackageResponse) => {
          expect(event).toEqual(DELETE_DELIVERY_RESPONSE);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/deletedeliverypackage`,
      );
      expect(request.request.method).toBe('POST');
      request.flush(DELETE_DELIVERY_RESPONSE);
      httpMock.verify();
    });

    it('should catchError when API return 400 error with invalid tracking number error message', () => {
      const url = `${service.baseUrl}/deletedeliverypackage`;
      service
        .deleteDelivery(CREATE_DELIVERY_REQUEST, 'location1', 'loop1')
        .subscribe(() => {
          expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
            new HttpErrorResponse({
              error: 'test',
              url: url,
              status: 400,
              statusText: 'Bad Request',
            }),
            400,
            'Delivery Service: Delete Delivery Stop',
            BANNER_TYPE.API_400_ERROR,
            new HttpErrorResponse({
              error: 'test',
              url: url,
              status: 400,
              statusText: 'Bad Request',
            }),
          );
        });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
    });
  });

  describe('getServiceLevelCods', () => {
    it('should get service level cods', () => {
      service
        .getServiceLevelCods()
        .subscribe((event: ServiceLevelCodsResponse) => {
          expect(event).toEqual(SERVICE_LEVEL_CODS_RESPONSE);
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/service-cod-required`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(SERVICE_LEVEL_CODS_RESPONSE);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should catchError when API return 400 error with invalid tracking number error message', () => {
      const url = `${service.baseUrl}/service-cod-required`;
      service.getServiceLevelCods().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Delivery Service: Service COD Required',
          BANNER_TYPE.API_400_ERROR,
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('validateDeliveryPackage', () => {
    it('should validate delivery package', () => {
      service
        .validateDeliveryPackage(['TRACK123'])
        .subscribe((event: ValidateDeliveryPackageResponse) => {
          expect(event).toEqual(VALIDATE_DELIVERY_PACKAGE_RESPONSE);
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/delivery/validate?trackNumList=TRACK123`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(VALIDATE_DELIVERY_PACKAGE_RESPONSE);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should catchError when API return 400 error', () => {
      const url = `${service.baseUrl}/delivery/validate?trackNumList=TRACK123`;
      service.validateDeliveryPackage(['TRACK123']).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Delivery Service: Validate Delivery Package Service',
          BANNER_TYPE.API_400_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
});
