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
import { DeviceAdmin } from 'src/app/core/models/admin';
import { CommonUtils } from '../../../utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { DeviceService } from './device.service';

describe('DeviceService', () => {
  let service: DeviceService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const MOCK_DEVICE_BODY: DeviceAdmin = {
    employeeId: '',
    driverId: '',
    email: '',
    lastName: '',
    firstName: '',
    lastLoggedIn: '',
    insertTime: '',
    addedBy: '',
    os: '',
    buildVersion: '',
    model: '',
    enabled: false,
    id: 0,
    locationCode: '',
  };

  const MOCK_TABLE_CONSTS: DeviceAdmin[] = [{ ...MOCK_DEVICE_BODY }];

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        DeviceService,
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['updateLoadingModal']),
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
    httpMock = TestBed.inject(HttpTestingController);
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    service = TestBed.inject(DeviceService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllDevicesByLocation', () => {
    it('should get all devices by lopcation', () => {
      const locationCode = 'TEST';
      service.getAllDevicesByLocation(locationCode).subscribe((event) => {
        expect(event.response.devices).toEqual(MOCK_TABLE_CONSTS);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-all-devices-by-location?locationCode=${locationCode}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { devices: MOCK_TABLE_CONSTS } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const locationCode = 'TEST';
      const url = `${service.baseUrl}get-all-devices-by-location?locationCode=${locationCode}`;
      service.getAllDevicesByLocation(locationCode).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Device Service: Get All Devices',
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

  describe('addDeviceByLocation', () => {
    it('should add device by location', () => {
      service.addDeviceByLocation(MOCK_DEVICE_BODY).subscribe((event) => {
        expect(event).toEqual({
          code: 200,
          message: 'Device Added Successful',
        });
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}add-device-by-location`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        code: 200,
        message: 'Device Added Successful',
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}add-device-by-location`;
      service.addDeviceByLocation(MOCK_DEVICE_BODY).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Device Service: Add Device By Location',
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

  describe('editDeviceByLocation', () => {
    it('should edit device', () => {
      service.editDeviceByLocation(MOCK_DEVICE_BODY).subscribe((event) => {
        expect(event).toEqual({
          message: 'Device 29847527436 Added Successful',
          code: 200,
        });
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}edit-device-in-location`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({
        message: 'Device 29847527436 Added Successful',
        code: 200,
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}edit-device-in-location`;
      service.editDeviceByLocation(MOCK_DEVICE_BODY).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Device Service: Edit Device By Location',
          BANNER_TYPE.API_400_ERROR,
          false,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('deleteDeviceByLocation', () => {
    it('should delete device', () => {
      service.deleteDevice('1').subscribe((event) => {
        expect(event).toEqual({
          message: 'Device was deleted',
          code: 200,
        });
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}delete-device?deleteDeviceId=${1}`,
      );
      expect(request.request.method).toBe('DELETE');
      request.flush({ message: 'Device was deleted', code: 200 });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}delete-device?deleteDeviceId=${1}`;
      service.deleteDevice('1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Device Service: Delete Device',
          BANNER_TYPE.API_400_ERROR,
          false,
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
