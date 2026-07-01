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
import { MOCK_TABLE_CONSTS } from 'src/app/components/admin/access-point/access-point.test.constants';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  AdlDetail,
  AdlDetails,
  GetAllUAPs,
  UapLocation,
  UpdateAdlBody,
} from 'src/app/core/models/admin/adl.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { AdlService } from './adl.service';

describe('AdlService', () => {
  let service: AdlService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockAdls: AdlDetails[] = [
    {
      loop: 'QA1',
      adls: [
        {
          uapPublicId: '34763804',
          name: 'PECHT UAP 4',
        } as AdlDetail,
        {
          uapPublicId: '59572476',
          name: 'PECHT UAP 6',
        } as AdlDetail,
        {
          uapPublicId: '24805611',
          name: 'CONCORDE INSURANCE',
        } as AdlDetail,
        {
          uapPublicId: '24778744',
          name: 'HOCKEY SUPERSTORE',
        } as AdlDetail,
      ],
    },
    {
      loop: '01A',
      adls: [
        {
          uapPublicId: '59572476',
          name: 'PECHT UAP 6',
        } as AdlDetail,
        {
          uapPublicId: '34763804',
          name: 'PECHT UAP 4',
        } as AdlDetail,
      ],
    },
  ];

  const mockUpdateAdlBody = [
    {
      uapPublicId: 'U14309023',
      route: 'BBP',
      name: 'ARSENAULT BEST',
      assign: false,
    },
    {
      uapPublicId: 'U31341296',
      route: 'BBP',
      name: 'GRANT THORNTON LLP',
      assign: false,
    },
    {
      uapPublicId: 'U49340030',
      route: 'BBP',
      name: 'GRECO PIZZA DONAIR',
      assign: false,
    },
  ];

  const mockUAPs: GetAllUAPs = {
    response: {
      uapLocations: [
        {
          uapPublicId: 'U50123503',
          name: 'THE INN AT PETERS',
        } as UapLocation,
        {
          uapPublicId: 'U10676670',
          name: 'WHATISONPEI.COM',
        } as UapLocation,
        {
          uapPublicId: 'U15605219',
          name: 'PECHT UAP 4',
        } as UapLocation,
        {
          uapPublicId: 'U51339145',
          name: 'THE GAHAN HOUSE PUB & BREWERY',
        } as UapLocation,
        {
          uapPublicId: 'U68670817',
          name: 'SOURIS HARBOUR AUTHORITY',
        } as UapLocation,
        {
          uapPublicId: 'U74932595',
          name: 'PECHT UAP 2',
        } as UapLocation,
        {
          uapPublicId: 'U93354808',
          name: 'QUEEN STREET COMMONS',
        } as UapLocation,
        {
          uapPublicId: 'U85335568',
          name: 'NATURALLY YOURS STUDIO',
        } as UapLocation,
        {
          uapPublicId: 'U14309023',
          name: 'ARSENAULT BEST',
        } as UapLocation,
        {
          uapPublicId: 'U46123931',
          name: 'LIGHTHOUSE BAPTIST CHURCH',
        } as UapLocation,
        {
          uapPublicId: 'U49340030',
          name: 'GRECO PIZZA DONAIR',
        } as UapLocation,
        {
          uapPublicId: 'U99596788',
          name: 'PECHT UAP 1',
        } as UapLocation,
        {
          uapPublicId: 'U80932029',
          name: 'PECHT UAP 5',
        } as UapLocation,
        {
          uapPublicId: 'U01606646',
          name: 'PECHT UAP 7',
        } as UapLocation,
        {
          uapPublicId: 'U83364503',
          name: 'MACDOUGALL STEEL ERECTORS INC.',
        } as UapLocation,
        {
          uapPublicId: 'U54672994',
          name: 'HOLLAND COLLEGE',
        } as UapLocation,
        {
          uapPublicId: 'U31341296',
          name: 'GRANT THORNTON LLP',
        } as UapLocation,
        {
          uapPublicId: 'U72321918',
          name: 'SAVE EASY STORE',
        } as UapLocation,
        {
          uapPublicId: 'U76265839',
          name: 'PECHT UAP 6',
        } as UapLocation,
        {
          uapPublicId: 'U84790149',
          name: 'H&R BLOCK',
        } as UapLocation,
        {
          uapPublicId: 'U56934457',
          name: 'PECHT UAP 8',
        } as UapLocation,
      ],
    },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        AdlService,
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
  });

  beforeEach(() => {
    httpMock = TestBed.inject(HttpTestingController);
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    service = TestBed.inject(AdlService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllADlDetails', () => {
    it('should get all adls details', () => {
      service.getAllADlDetails('TEST').subscribe((data) => {
        expect(data.response.adlDetails).toBe(MOCK_TABLE_CONSTS);
      });

      const request = httpMock.expectOne(`${service.baseUrl}adl/details/TEST`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { adlDetails: MOCK_TABLE_CONSTS } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(1);
      expect(commonUtilSpy.lockUpdateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.lockUpdateLoadingModal).toHaveBeenCalledTimes(1);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}adl/details/TEST`;
      service.getAllADlDetails('TEST').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Adl Service: Get All Adl Details',
          BANNER_TYPE.TABLE_DATA_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
    });
  });

  describe('getAllAdlsByLocation', () => {
    it('should get all adls by location', () => {
      service.getAllAdlsByLocation('1').subscribe((event) => {
        expect(event.response.adlOverview).toEqual(mockAdls);
      });
      const request = httpMock.expectOne(`${service.baseUrl}adl/overview/1`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { adlOverview: mockAdls } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}adl/overview/1`;
      service.getAllAdlsByLocation('1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Adl Service: Get Adls by Location',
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

  describe('getUAPLocations', () => {
    it('should get all adls available at the UAP location by', () => {
      service.getUAPLocations('test').subscribe((event: GetAllUAPs) => {
        expect(event).toEqual(mockUAPs);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}adl/findUAPLocations`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(mockUAPs);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}adl/findUAPLocations`;
      service.getUAPLocations('test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Adl Service: Get All UAP Locations',
          BANNER_TYPE.UAP_LOCATION_ERROR,
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('editAdls', () => {
    it('should successfully editAdls', () => {
      service.editAdls(mockUpdateAdlBody, 'test').subscribe((event) => {
        expect(event).toEqual({} as UpdateAdlBody);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}adl/assign-unassign`,
      );
      expect(request.request.method).toBe('POST');
      request.flush({});
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}adl/assign-unassign`;
      service.editAdls(mockUpdateAdlBody, 'test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Adl Service: Edit Adls',
          BANNER_TYPE.API_ERROR,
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
