import {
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
import {
  GetAddressBookResponse,
  SaveAddressbookRequest,
} from 'src/app/core/models/operations/address-book.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { AddressBookService } from './address-book.service';

describe('AddressBookService', () => {
  let service: AddressBookService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const MOCK_ADDRESS_BOOK_RESPONSE: GetAddressBookResponse = {
    code: 200,
    status: 'success',
    response: [
      {
        customerId: 73923463,
        locationId: 28496846,
        addressId: 2500687304,
        customername: 'QA TEST23',
        streetnumber: '1457',
        streetname: 'HIDEAWAY LN',
        pd2: 'HILLSDALE',
        postalcode: '49242',
        isocode: 'US',
        poldivoneflag: 'ALLOWED',
        poldivthreeflag: 'ALLOWED',
        postalcodeflag: 'REQUIRED',
        postalpattern: '^[A-Z0-9]{1,8}$',
        loop: '',
        pd1: '',
      },
      {
        customerId: 74020233,
        locationId: 28496846,
        addressId: 2500687898,
        customername: 'QA TESTER',
        streetnumber: '640',
        streetname: 'WINTERS AVENUE',
        pd2: 'PARAMUS',
        postalcode: '07652',
        isocode: 'US',
        poldivoneflag: 'ALLOWED',
        poldivthreeflag: 'ALLOWED',
        postalcodeflag: 'REQUIRED',
        postalpattern: '^[A-Z0-9]{1,8}$',
        loop: '',
        pd1: '',
      },
    ],
  };

  const MOCK_ADDRESS_BOOK_REQUEST: SaveAddressbookRequest = {
    route: '001',
    customername: 'QA TEST23',
    streetnumber: '1457',
    streetname: 'HIDEAWAY LN',
    pd2: 'HILLSDALES',
    postalcode: '49242',
    country: 'US',
    floor: '',
    suite: '',
    pd1: '',
  };

  const MOCK_SAVE_ADDRESS_BOOK_RESPONSE = {
    code: 200,
    status: 'success',
    message: 'Customer Saved Successfully',
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        AddressBookService,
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
    service = TestBed.inject(AddressBookService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAddressBook', () => {
    it('should get available address book values', () => {
      service
        .getAddressBook('test', 'test', 'test', 'test')
        .subscribe((event) => {
          expect(event).toEqual(MOCK_ADDRESS_BOOK_RESPONSE);
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}/searchcustomer?customerName=test&route=test&streetName=test&city=test`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(MOCK_ADDRESS_BOOK_RESPONSE);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should catchError when API return 400 error', () => {
      service.getAddressBook('test', 'test', 'test', 'test').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}/searchcustomer?customerName=test&route=test&streetName=test&city=test`,
      );
      expect(request.request.method).toBe('GET');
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
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('saveAddressBook', () => {
    it('should save input value to address book', () => {
      service
        .saveToAddressBook(MOCK_ADDRESS_BOOK_REQUEST)
        .subscribe((event) => {
          expect(event).toEqual(MOCK_SAVE_ADDRESS_BOOK_RESPONSE);
          expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        });
      const request = httpMock.expectOne(`${service.baseUrl}/savecustomer`);
      expect(request.request.method).toBe('POST');
      request.flush(MOCK_SAVE_ADDRESS_BOOK_RESPONSE);
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should catchError when API return 400 error', () => {
      service.saveToAddressBook(MOCK_ADDRESS_BOOK_REQUEST).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(`${service.baseUrl}/savecustomer`);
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
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
});
