import { TestBed } from '@angular/core/testing';
import type { MockedObject } from 'vitest';

import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import type {
  EquipmentNumRequest,
  ManifestRequest,
  OutboundExtractRequest,
  OutboundScanRequest,
  UldExtractRequest,
} from '@models/reports/reports.model';
import {
  mockHttpErrorResponse,
  mockManifest,
  mockOutboundExtract,
  mockUldExtractReport,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { PositionBasedReportsService } from './position-based-reports.service';

describe('PositionBasedReportsService', () => {
  let service: PositionBasedReportsService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let errorHandleSpy: MockedObject<ErrorhandleService>;
  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        PositionBasedReportsService,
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
    service = TestBed.inject(PositionBasedReportsService);
  });
  beforeEach(() => {
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as MockedObject<ErrorhandleService>;
    errorHandleSpy.handleError.mockReturnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(PositionBasedReportsService);
  });
  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getOutboundExtractReport', () => {
    const outboundExtractRequest: OutboundExtractRequest = {
      sortCode: 'All',
      sortDate: '07-17-2024',
      extractType: 'OPSYS Outbound All',
    };

    it('should get Outbound Extract Report', () => {
      service
        .getOutboundExtractReport(outboundExtractRequest)
        .subscribe((event) => {
          expect(event.response.outboundExtract).toEqual(mockOutboundExtract);
        });
      const request = httpMock.expectOne(
        `${service.baseUrl}Outbound-Extract-Report?sortCode=${outboundExtractRequest.sortCode}&sortDate=${outboundExtractRequest.sortDate}&extractType=OPSYS%20Outbound%20All`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          outboundExtract: mockOutboundExtract,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Outbound-Extract-Report?sortCode=${outboundExtractRequest.sortCode}&sortDate=${outboundExtractRequest.sortDate}&extractType=OPSYS%20Outbound%20All`;
      service.getOutboundExtractReport(outboundExtractRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'PositionBasedReports Service: Outbound Extract Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getOutboundScanReport', () => {
    const outboundScanRequest: OutboundScanRequest = {
      sortCode: 'All',
      localDate: '07-17-2024',
      pkgscans: 'OPSYS Outbound All',
    };

    it('should get Outbound Scan Report', () => {
      service.getOutboundScanReport(outboundScanRequest).subscribe((event) => {
        expect(event.response.outboundScan).toEqual(mockOutboundExtract);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}Outbound-Scan-Report?sortCode=${outboundScanRequest.sortCode}&localDate=${outboundScanRequest.localDate}&pkgscans=OPSYS%20Outbound%20All`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          outboundScan: mockOutboundExtract,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Outbound-Scan-Report?sortCode=${outboundScanRequest.sortCode}&localDate=${outboundScanRequest.localDate}&pkgscans=OPSYS%20Outbound%20All`;
      service.getOutboundScanReport(outboundScanRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'PositionBasedReports Service: Outbound Scan Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getManifestReport', () => {
    const manifestRequest: ManifestRequest = {
      sortDate: '07-17-2024',
    };

    it('should get Manifest Report', () => {
      service.getManifestReport(manifestRequest).subscribe((event) => {
        expect(event.response.manifest).toEqual(mockManifest);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}Manifest-Report?sortDate=${manifestRequest.sortDate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          manifest: mockManifest,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}Manifest-Report?sortDate=${manifestRequest.sortDate}`;
      service.getManifestReport(manifestRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'PositionBasedReports Service: Manifest Report',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });
  describe('getEquipmentNumber', () => {
    const equipmentNumRequest: EquipmentNumRequest = {
      sortDate: '07-17-2024',
    };

    it('should get Manifest Report', () => {
      service.getEquipmentNumber(equipmentNumRequest).subscribe((event) => {
        expect(event.response.nums).toEqual(['123']);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}uld-extract/get-equip-numbers?sortDate=${equipmentNumRequest.sortDate}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          nums: ['123'],
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}uld-extract/get-equip-numbers?sortDate=${equipmentNumRequest.sortDate}`;
      service.getEquipmentNumber(equipmentNumRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'PositionBasedReports Service: Equipment Number',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getUldExtractReport', () => {
    const uldExtractRequest: UldExtractRequest = {
      location: 'PECHT',
      sortDate: '07-17-2024',
      equipNumber: '123',
    };

    it('should get ULD extract Report', () => {
      service.getUldExtractReport(uldExtractRequest).subscribe((event) => {
        expect(event.response.report).toEqual(mockUldExtractReport);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}uld-extract/report?location=${uldExtractRequest.location}&sortDate=${uldExtractRequest.sortDate}&equipNumber=${uldExtractRequest.equipNumber}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({
        response: {
          report: mockUldExtractReport,
        },
      });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}uld-extract/report?location=${uldExtractRequest.location}&sortDate=${uldExtractRequest.sortDate}&equipNumber=${uldExtractRequest.equipNumber}`;
      service.getUldExtractReport(uldExtractRequest).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          mockHttpErrorResponse(url),
          400,
          'PositionBasedReports Service: Uld extract Report',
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
