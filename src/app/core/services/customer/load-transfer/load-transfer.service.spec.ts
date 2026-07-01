import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
  MOCK_GET_TRANSFER_LOAD_RESPONSE,
  MOCK_LOAD_TRANSFER_DATA,
  MOCK_PROCESS_TRANSFER_LOAD_RESPONSE,
} from 'src/app/components/customer/load-transfer/load-transfer.constants';
import {
  LoadTransferRequest,
  LoadTransferResponse,
  ProcessLoadTransferResponse,
} from 'src/app/core/models/customer/load-transfer.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { LoadTransferService } from './load-transfer.service';

describe('LoadTransferService', () => {
  let service: LoadTransferService;
  let httpMock: HttpTestingController;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandlerSpy: jasmine.SpyObj<ErrorhandleService>;

  beforeEach(() => {
    const commonUtilsSpyObj = jasmine.createSpyObj('CommonUtils', [
      'updateLoadingModal',
    ]);
    const errorHandlerSpyObj = jasmine.createSpyObj('ErrorhandleService', [
      'handleError',
    ]);

    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        LoadTransferService,
        { provide: CommonUtils, useValue: commonUtilsSpyObj },
        { provide: ErrorhandleService, useValue: errorHandlerSpyObj },
      ],
    });

    service = TestBed.inject(LoadTransferService);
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

  describe('getLoads', () => {
    it('should call updateLoadingModal with true and false', () => {
      const mockResponse: LoadTransferResponse =
        MOCK_GET_TRANSFER_LOAD_RESPONSE;
      const request = { sortCode: 'T', selectedDate: '2024-12-12' };

      service.getLoads(request).subscribe((response) => {
        expect(response).toEqual(mockResponse);
      });

      const req = httpMock.expectOne(
        `${environment.apiUrl}/customer/transfer-load/get-loads?sortCode=T&selectedDate=2024-12-12`,
      );
      expect(req.request.method).toBe('GET');

      req.flush(mockResponse);

      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should handle error correctly', () => {
      const mockError = new ErrorEvent('Network error');
      const request = { sortCode: 'T', selectedDate: '2024-12-12' };
      service.getLoads(request).subscribe(
        () => fail('expected an error, not data'),
        () => {
          expect(errorHandlerSpy.handleError).toHaveBeenCalled();
        },
      );

      const req = httpMock.expectOne(
        `${environment.apiUrl}/customer/transfer-load/get-loads?sortCode=T&selectedDate=2024-12-12`,
      );
      req.error(mockError);

      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('processLoads', () => {
    it('should process loads and handle success response', () => {
      const request: LoadTransferRequest = MOCK_LOAD_TRANSFER_DATA[0];
      const response: ProcessLoadTransferResponse =
        MOCK_PROCESS_TRANSFER_LOAD_RESPONSE;

      service.processLoads(request).subscribe((res) => {
        expect(res).toEqual(response);
        expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });

      const req = httpMock.expectOne(service.baseUrl.concat('/process-loads'));
      expect(req.request.method).toBe('POST');
      req.flush(response);
    });
  });
});
