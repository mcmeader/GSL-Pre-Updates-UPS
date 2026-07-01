import {
  HttpErrorResponse,
  HttpHeaders,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { Message } from '../../models/message.model';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';
import { MessagingService } from './messaging.service';

describe('MessagingService', () => {
  let service: MessagingService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockMessage: Message = {
    id: 'message12345',
    location: 'USA',
    route: 'route1',
  } as Message;

  const mockRoute = 'test';
  const mockLocation = 'test-location';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
      providers: [
        MessagingService,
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
    service = TestBed.inject(MessagingService);
    service.httpOptions = {
      headers: new HttpHeaders({
        'Content-type': 'application/JSON',
      }),
    };
    service.apiURL = '';
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('newMessage', () => {
    it('should post the message', () => {
      service.newMessage(mockMessage).subscribe((m) => {
        expect(m.id).toBe('message12345');
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.apiURL}/newMessage?Message=${mockMessage.id}`,
      );
      expect(request.request.method).toBe('POST');
      request.flush(mockMessage);
      httpMock.verify();

      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.apiURL}/newMessage?Message=${mockMessage.id}`;
      service.newMessage(mockMessage).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Message Service: New Message',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('messagesByLocation', () => {
    it('should get the message by location', () => {
      service.messagesByLocation(mockLocation).subscribe((m) => {
        expect(m.id).toBe('message12345');
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });

      const request = httpMock.expectOne(
        `${service.apiURL}/messagesByLocation?Location=${mockLocation}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(mockMessage);
      httpMock.verify();

      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.apiURL}/messagesByLocation?Location=${mockLocation}`;
      service.messagesByLocation(mockLocation).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Message Service: Get Messages By Location',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('messagesByRoute', () => {
    it('should get the message by route', () => {
      service.messagesByRoute(mockLocation, mockRoute).subscribe((m) => {
        expect(m.id).toBe('message12345');
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });

      const request = httpMock.expectOne(
        `${service.apiURL}/messagesByRoute?Location=${mockLocation}&Route=${mockRoute}`,
      );
      expect(request.request.method).toBe('GET');
      request.flush(mockMessage);
      httpMock.verify();

      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.apiURL}/messagesByRoute?Location=${mockLocation}&Route=${mockRoute}`;
      service.messagesByRoute(mockLocation, mockRoute).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'Message Service: Get Messages By Route',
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
