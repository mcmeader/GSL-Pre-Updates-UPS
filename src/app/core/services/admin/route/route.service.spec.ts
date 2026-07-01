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
import { RouteAdmin } from 'src/app/core/models/admin';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { RouteService } from './route.service';

describe('RouteService', () => {
  let service: RouteService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockRoute: RouteAdmin = {
    id: 1981858418,
    vehicle: 'TestQAVehicle',
    route_id: 'KKK',
    leavebldg_time: '11:30',
    is_optimizeroute: '1',
    startend_location: 'LEHENGRABEN 22',
    startend_address: 'Facility 2',
    startend_latitude: '',
    startend_longitude: '',
    break_exist: '1',
    break_start: '1',
    break_end: '1',
    break_duration: '5',
    waittime_del: '4',
    waittime_pickup: '4',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        RouteService,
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
  });

  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(RouteService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllRoutes', () => {
    it('should get all routes', () => {
      service.getAllRoutes('test').subscribe((event) => {
        expect(event.response.routes).toEqual([mockRoute]);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-all-routes?locationCode=test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { routes: [mockRoute] } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-all-routes?locationCode=test`;
      service.getAllRoutes('test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Route Service: Get All Routes',
          BANNER_TYPE.TABLE_DATA_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('editRoute', () => {
    it('should edit route', () => {
      service.editRoute(mockRoute).subscribe((event) => {
        expect(event.response.routes).toEqual([mockRoute]);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}edit-Route?routeid=${mockRoute.id}`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({ response: { routes: [mockRoute] } });
      httpMock.verify();

      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}edit-Route?routeid=${mockRoute.id}`;
      service.editRoute(mockRoute).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Route Service: Edit Route',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('createRoute', () => {
    it('should create new route', () => {
      service.createRoute(mockRoute, 'test').subscribe((event) => {
        expect(event.response.routes).toEqual([mockRoute]);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}Add-Route?locationCode=test`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({ response: { routes: [mockRoute] } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Add-Route?locationCode=test`;
      service.createRoute(mockRoute, 'test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 500,
            statusText: 'Bad Request',
          }),
          500,
          'Route Service: Create Route',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 500, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should display route error banner if a 400 error is thrown', () => {
      const url = `${service.baseUrl}Add-Route?locationCode=test`;
      service.createRoute(mockRoute, 'test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
          BANNER_TYPE.ROUTE_EXISTS,
        );
        expect(errorHandleSpy.handleError).toHaveBeenCalledTimes(0);
      });
      httpMock
        .expectOne(url)
        .flush({ code: 400 }, { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('deleteRoute', () => {
    it('should delete user', () => {
      service.deleteRoute(mockRoute.route_id, '1', '1').subscribe((event) => {
        expect(event.response).toEqual({ message: 'User deleted sucessfully' });
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}Delete-Route?routeid=${mockRoute.route_id}&locationcode=1`,
      );
      expect(request.request.method).toBe('DELETE');
      request.flush({ response: { message: 'User deleted sucessfully' } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Delete-Route?routeid=${mockRoute.route_id}&locationcode=1`;
      service.deleteRoute(mockRoute.route_id, '1', '1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Route Service: Delete Route',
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
