import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { MOCK_GET_EDI_RESPONSE } from 'src/app/components/customer/reprocess-edi/reprocess-edi.constants';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { GetEdiResponse } from '../../../models/customer/edi.model';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { EdiService } from './edi.service';

describe('EdiService', () => {
  let service: EdiService;
  let httpMock: HttpTestingController;
  let commonUtils: CommonUtils;
  let errorHandler: ErrorhandleService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CommonUtils, ErrorhandleService],
    });
    service = TestBed.inject(EdiService);
    httpMock = TestBed.inject(HttpTestingController);
    commonUtils = TestBed.inject(CommonUtils);
    errorHandler = TestBed.inject(ErrorhandleService);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch EDIs successfully', () => {
    const mockResponse: GetEdiResponse = MOCK_GET_EDI_RESPONSE;

    spyOn(commonUtils, 'updateLoadingModal');
    spyOn(errorHandler, 'handleError').and.callThrough();

    service.getEDIs().subscribe((response) => {
      expect(response).toEqual(mockResponse);
      expect(commonUtils.updateLoadingModal).toHaveBeenCalledWith(true);
    });

    const req = httpMock.expectOne(
      `${environment.apiUrl}/reprocessEDI/getEDIs`,
    );
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should handle error when fetching EDIs', () => {
    const mockError = new ErrorEvent('Network error');

    spyOn(commonUtils, 'updateLoadingModal');
    spyOn(errorHandler, 'handleError').and.callThrough();

    service.getEDIs().subscribe();

    const req = httpMock.expectOne(
      `${environment.apiUrl}/reprocessEDI/getEDIs`,
    );
    req.error(mockError);
  });
});
