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
import { ALL_GROUP_DATA } from 'src/app/components/admin/location-admin/location-profile-popup/location-profile.constants';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { MOCK_LOCATION_GROUPS } from 'src/app/components/shared/mock-api-return-values.constants';
import {
  AddLocationGroupResponse,
  Country,
  GetLocationGroups,
  LocationGroup,
  LocationProfile,
  UpdateLocationGroupPayload,
} from 'src/app/core/models/admin';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { LocationService } from './location.service';

export const mockLocationProfile: LocationProfile = {
  address: {
    id: 2501024080,
    version: 1,
    customername: 'ABCDF',
    streetnumber: '',
    streetprefix: '',
    streetname: 'ABCDF',
    streetname2: 'Additional ABCDF',
    streettype: '',
    streetsuffix: '',
    floor: '',
    suite: '',
    pd1: 'AB',
    pd2: 'ABCDF',
    pd3: '',
    postalcode: 'ABCDF',
    countryId: {
      isoCode: '',
      postalPattern: '',
      defaultCurrency: '',
      polDivOne: '',
      polDivThree: '',
      postalCode: '',
    },
  },
  id: 84071767,
  locationCode: 'ABCDFG',
  locationName: 'ABCDF',
  currency: 'USD',
  gmtTimeZone: 'US/Eastern GMT-04:00',
  pkgSlic: 'ABCDF',
  hubSlic: '',
  mnemonic: '',
  region: '32',
  district: '7',
  latitude: '43.23',
  longitude: '-62.12',
  ospId: '',
  locationSetup: '',
  apiKey: 'false',
  dataRetentionDays: '7',
  locationType: '00',
  adlActive: false,
  interceptsActive: false,
  messagingEnabled: true,
  gioEnabled: false,
  onRoadPickUpEnabled: false,
  onRoadCheckTime: '',
  safePlacePhotoEnabled: false,
  byodEnabled: false,
  hazmatEnabled: false,
  centerSlicEnabled: true,
  driverReleaseEnabled: false,
  onCallPickupProvideReceipt: false,
  fileUploadEnabled: false,
  driverLoadVisibility: false,
  handoverVisibility: false,
  edwEtaApiOnlyVisibility: false,
  gtsTimeCardEnabled: false,
  dataFeedType: '',
  contractorId: '',
  contractorName: '',
  supGroupLocation: '',
  supGroupDriver: '',
  sendDataTime: '',
  sendDataLocationTime: '',
  sendDataDriverTime: '',
  additionalTimeCardFeed: false,
  additionalContractorId: '',
  additionalContractorName: '',
  additionalSupGroup: '',
  additionalSendDataTime: '',
  primaryName: '',
  primaryEmail: '',
  primaryPhone: '',
  secondaryName: '',
  secondaryEmail: '',
  secondaryPhone: '',
  idoType: '',
  leaveBuildingTime: '',
  breakStart: '',
  breakEnd: '',
  breakDuration: '',
  waitTimeDelivery: '',
  waitTimePickup: '',
  distanceUnits: '',
  edwEnabled: false,
  forecastCheckTime: '',
  optimizationEnabled: false,
  optimizedDeliveryOrder: false,
  routeDeliveryOrder: false,
  itineraryReordering: true,
  followMyDeliveryEnabled: false,
  forecastSmartScanEnabled: false,
  trimbleDispatchPlanning: false,
  startEndLocation: '',
  currVehicleIndex: 0,
  vehicleType: '',
  locationGroups: ALL_GROUP_DATA,
};

export const mockLocations = [
  {
    id: 9734559,
    apiKey: 'false',
    byod: false,
    country: 'IT',
    district: '01',
    gioEnabled: true,
    ido: false,
    locationCode: 'ITBGM',
    locationName: 'ITBGM',
    messaging: true,
    mnemonic: 'ITBGM',
    pkgSlic: '2425',
    hubSlic: '2425',
    region: '16',
  },
];

export const mockGroups: GetLocationGroups = {
  code: 0,
  status: '',
  response: {
    locationGroups: MOCK_LOCATION_GROUPS,
  },
};

describe('LocationService', () => {
  let service: LocationService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockGoodCountryList: Country[] = [
    {
      isoCode: 'AA',
      postalPattern: 'Test',
      defaultCurrency: 'Test',
      polDivOne: 'Test',
      polDivThree: 'Test',
      postalCode: 'Test',
    },
  ];

  const mockDirtyCountryList: Country[] = [
    {
      isoCode: '1',
      postalPattern: 'Test',
      defaultCurrency: 'Test',
      polDivOne: 'Test',
      polDivThree: 'Test',
      postalCode: 'Test',
    },
    {
      isoCode: 'AA',
      postalPattern: 'Test',
      defaultCurrency: 'Test',
      polDivOne: 'Test',
      polDivThree: 'Test',
      postalCode: 'Test',
    },
  ];

  const mockTimeZones = ['GMT'];

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        LocationService,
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

    httpMock = TestBed.inject(HttpTestingController);
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    service = TestBed.inject(LocationService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getCurrentLocation$', () => {
    it('should get currentLocation when you update it', () => {});
  });

  describe('getLocationGroups', () => {
    it('should get location group', () => {
      service.getLocationGroups().subscribe((event) => {
        expect(event.response).toEqual(mockGroups.response);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-location-groups`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(mockGroups);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-location-groups`;
      service.getLocationGroups().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Get LocationGroups',
          BANNER_TYPE.LOCATION_GROUPS_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getAllCountries', () => {
    it('should get all country list if countries are valid', () => {
      service.getAllCountries().subscribe((event) => {
        expect(event.response.country).toEqual(mockGoodCountryList);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-all-countries`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { country: mockGoodCountryList } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should filter out all bad countries', () => {
      service.getAllCountries().subscribe((event) => {
        expect(event.response.country).toEqual(mockGoodCountryList);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-all-countries`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { country: mockDirtyCountryList } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-all-countries`;
      service.getAllCountries().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Get All Countries',
          BANNER_TYPE.COUNTRY_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getAllTimezones', () => {
    it('should get all time zones list', () => {
      service.getAllTimezones().subscribe((event) => {
        expect(event.response).toEqual(mockTimeZones);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-all-timezones`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: mockTimeZones });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-all-timezones`;
      service.getAllTimezones().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Get All Timezones',
          BANNER_TYPE.TIMEZONE_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getLocationsByGroup', () => {
    it('should get all location by locationGroup', () => {
      service.getLocationsByGroup('1', false).subscribe((event) => {
        expect(event.response.locations).toEqual(mockLocations);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-locations-per-group?locationGroup=${1}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { locations: mockLocations } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }get-locations-per-group?locationGroup=${1}`;
      service.getLocationsByGroup('1', false).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Get Locations By Group',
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

  describe('getLocationProfile', () => {
    it('should get location profile by locationCode', () => {});

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-location-profile?locationCode=${1}`;
      service.getLocationProfile('1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Get Location Profile',
          BANNER_TYPE.LOCATION_PROFILE_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getLinkedSitesByGroup', () => {
    it('should get linked site by group', () => {
      const mockLinkedSite = [
        {
          id: 1,
          code: 'c1',
          name: 'name',
          slic: 'slick',
        },
      ];
      service.getLinkedSitesByGroup('1').subscribe((event) => {
        expect(event.response.locations).toEqual(mockLinkedSite);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-linked-sites-per-group?locationGroup=${1}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { locations: mockLinkedSite } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${
        service.baseUrl
      }get-linked-sites-per-group?locationGroup=${1}`;
      service.getLinkedSitesByGroup('1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Get Linked Sites By Group',
          BANNER_TYPE.GROUP_LINKED_SITES_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('addLocation', () => {
    const mockLocation = {} as LocationProfile;

    it('should add location', () => {
      service.addLocation(mockLocation, 'Test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}add-location?locationCode=Test`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    xit('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}add-location?locationCode=Test`;
      service.addLocation(mockLocation, 'Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Add Location',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('updateLocation', () => {
    const mockLocation = {} as LocationProfile;

    it('should add location', () => {
      service.updateLocation(mockLocation, 'Test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}update-location?locationCode=Test`,
      );
      expect(request.request.method).toBe('PUT');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}update-location?locationCode=Test`;
      service.updateLocation(mockLocation, 'Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Update Location',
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

  describe('updateLocationGroup', () => {
    const mockLocationGroup = {} as UpdateLocationGroupPayload;

    it('should update location group', () => {
      service.updateLocationGroup('Test', mockLocationGroup).subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}update-location-group?locationGroup=Test`,
      );
      expect(request.request.method).toBe('PUT');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}update-location-group?locationGroup=Test`;
      service.updateLocationGroup('Test', mockLocationGroup).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Update Location Group',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('addLocationGroup', () => {
    it('should add location group', () => {
      const mockGroup = {
        code: 'test1',
        name: 'test',
      };
      const successResp: AddLocationGroupResponse = {
        code: 200,
        response: 'Success',
        status: 'OK',
      };
      service.addLocationGroup(mockGroup).subscribe((event) => {
        expect(event).toEqual(successResp);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}add-location-group`,
      );
      expect(request.request.method).toBe('POST');
      request.flush(successResp);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const mockGroup = {
        code: 'test1',
        name: 'test',
      };
      const url = `${service.baseUrl}add-location-group`;
      service.addLocationGroup(mockGroup).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Add Location Group',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('deleteLocationGroup', () => {
    const mockLocationGroup = {
      id: 1,
      code: 'TestCode',
      name: 'TestName',
      numberOfSites: 2,
      version: 1,
    } as LocationGroup;
    it('should delete location group', () => {
      service.deleteLocationGroup(mockLocationGroup, 'Test').subscribe();
      const request = httpMock.expectOne(
        `${service.baseUrl}delete-location-group?groupId=1`,
      );
      expect(request.request.method).toBe('DELETE');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}delete-location-group?groupId=1`;
      service.deleteLocationGroup(mockLocationGroup, 'Test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Location Service: Delete Location Group',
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
