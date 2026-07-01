import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import {
  MOCK_OPEN_NEW_ULO_REQUEST,
  MOCK_OPEN_NEW_ULO_RESPONSE,
} from 'src/app/components/position-operations/outbound-scan-gle/add-edit-uld-modal/add-edit-uld-modal.constants';
import { MOCK_GET_OUTBOUND_GLE_RESPONSE } from 'src/app/components/shared/table/outbound-scan-table/outbound-scan-table.constant';
import {
  CloseULORequest,
  CloseUloResponse,
  GetGleLoadsRequest,
  GetGleLoadsResponse,
} from 'src/app/core/models/position-operations/outbound-gle.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { OutboundGLEService } from './outbound-gle.service';

describe('OutboundGLEService', () => {
  let service: OutboundGLEService;
  let httpMock: HttpTestingController;
  let commonUtils: CommonUtils;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CommonUtils, ErrorhandleService],
    });
    service = TestBed.inject(OutboundGLEService);
    httpMock = TestBed.inject(HttpTestingController);
    commonUtils = TestBed.inject(CommonUtils);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should inject CommonUtils', () => {
    expect(commonUtils).toBeTruthy();
  });

  it('should fetch open ULOs', () => {
    const mockResponse = MOCK_GET_OUTBOUND_GLE_RESPONSE;

    service.getOpenULOs().subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/outbound/open-ulos/`);
    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should fetch GLE loads', () => {
    const mockRequest: GetGleLoadsRequest = {
      sortCode: 'code',
      sortDate: 'date',
      bay: 'bay',
      belt: 'belt',
    };
    const mockResponse = {} as GetGleLoadsResponse;

    service.getGleLoads(mockRequest).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(
      `${environment.apiUrl}/carryoverload/get-gle-loads?sortCode=code&sortDate=date&bay=bay&belt=belt`,
    );

    expect(req.request.method).toBe('GET');
    req.flush(mockResponse);
  });

  it('should open a new ULO', () => {
    const mockRequest = MOCK_OPEN_NEW_ULO_REQUEST;
    const mockResponse = MOCK_OPEN_NEW_ULO_RESPONSE;

    service.openNewUlo(mockRequest).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(
      `${environment.apiUrl}/outbound/open-new-ulo/`,
    );
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });

  it('should close a ULO', () => {
    const mockRequest: CloseULORequest = {
      uloId: 1234,
      percentFull: 100,
    };
    const mockResponse: CloseUloResponse = {
      code: 200,
      status: 'Success',
    };

    service.closeUlo(mockRequest).subscribe((response) => {
      expect(response).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${environment.apiUrl}/outbound/ulo/close/`);
    expect(req.request.method).toBe('POST');
    req.flush(mockResponse);
  });
});
