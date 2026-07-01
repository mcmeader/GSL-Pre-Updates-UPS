import { HttpErrorResponse } from '@angular/common/http';
import {
  HttpClientTestingModule,
  HttpTestingController,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { ApiResponse } from '../../models/common/api.common.model';
import { GetAllMessages, HomeMessage } from '../../models/home/message.model';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';
import { HomeMessageService } from './home-message.service';

describe('HomeMessageService', () => {
  let service: HomeMessageService;
  let httpMock: HttpTestingController;

  // --- Spies for injected dependencies ---
  const commonUtilsSpy = jasmine.createSpyObj<CommonUtils>('CommonUtils', [
    'updateLoadingModal',
  ]);

  // handleError returns observable so stream continues
  const errorHandlerSpy = jasmine.createSpyObj<ErrorhandleService>(
    'ErrorhandleService',
    ['handleError'],
  );

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [
        HomeMessageService,
        { provide: CommonUtils, useValue: commonUtilsSpy },
        { provide: ErrorhandleService, useValue: errorHandlerSpy },
      ],
    });

    service = TestBed.inject(HomeMessageService);
    httpMock = TestBed.inject(HttpTestingController);

    // reset spies each test
    commonUtilsSpy.updateLoadingModal.calls.reset();
    errorHandlerSpy.handleError.calls.reset();
  });

  afterEach(() => {
    httpMock.verify(); // ensure no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
    // baseUrl is built from environment.apiUrl + '/home-message/'
    expect(service.baseUrl.endsWith('/home-message/')).toBeTrue();
  });

  // --------------------------
  // getCurrentMessages
  // --------------------------
  it('getCurrentMessages: should GET and finalize loading modal (success path)', () => {
    const mockResponse: GetAllMessages = {
      code: 200,
      status: 'sucess',
      response: {
        messages: [
          {
            id: 1,
            header: 'Header',
            body: 'Body',
            displayType: 0 as any, // MESSAGE_TYPE placeholder
            start: new Date(),
            end: new Date(),
          },
        ],
      },
    };

    const nextSpy = jasmine.createSpy('next');
    const errorSpy = jasmine.createSpy('error');
    const completeSpy = jasmine.createSpy('complete');

    service.getCurrentMessages().subscribe({
      next: nextSpy,
      error: errorSpy,
      complete: completeSpy,
    });

    // Loading modal toggled on immediately
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);

    const req = httpMock.expectOne(`${service.baseUrl}get-current-messages`);
    expect(req.request.method).toBe('GET');

    // respond success
    req.flush(mockResponse);

    // finalize should toggle off
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    // called exactly twice: true then false
    expect(commonUtilsSpy.updateLoadingModal.calls.count()).toBe(2);

    expect(nextSpy).toHaveBeenCalledWith(mockResponse);
    expect(errorSpy).not.toHaveBeenCalled();
    expect(completeSpy).toHaveBeenCalled();
    // handleError should not be called
    expect(errorHandlerSpy.handleError).not.toHaveBeenCalled();
  });

  it('getCurrentMessages: should call errorHandler and finalize loading modal on error', () => {
    const nextSpy = jasmine.createSpy('next');
    const errorSpy = jasmine.createSpy('error'); // should not be called; our handler returns of()
    const completeSpy = jasmine.createSpy('complete');

    // Return a safe observable from error handler
    const safeReturn: GetAllMessages = {
      code: 500,
      status: 'error',
      response: { messages: [] },
    };
    errorHandlerSpy.handleError.and.returnValue(of(safeReturn));

    service.getCurrentMessages().subscribe({
      next: nextSpy,
      error: errorSpy,
      complete: completeSpy,
    });

    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);

    const req = httpMock.expectOne(`${service.baseUrl}get-current-messages`);
    expect(req.request.method).toBe('GET');

    const httpError = new HttpErrorResponse({
      status: 500,
      statusText: 'Server Error',
    });
    req.flush({ message: 'boom' }, { status: 500, statusText: 'Server Error' });

    // error handler called with proper banner type and context string
    expect(errorHandlerSpy.handleError).toHaveBeenCalled();
    const args = errorHandlerSpy.handleError.calls.mostRecent().args;
    expect(args[1]).toBe(500);
    expect(args[2]).toContain('User Service: Get All Users'); // matches your code
    expect(args[3]).toBe(BANNER_TYPE.TABLE_DATA_ERROR);

    // finalize turned loading off
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    expect(commonUtilsSpy.updateLoadingModal.calls.count()).toBe(2);

    // subscriber got safe value, not an error
    expect(nextSpy).toHaveBeenCalledWith(safeReturn);
    expect(errorSpy).not.toHaveBeenCalled();
    expect(completeSpy).toHaveBeenCalled();
  });

  // --------------------------
  // addNewMessage
  // --------------------------
  it('addNewMessage: should POST correct body, emit response, filter falsy, and finalize', () => {
    const payload: HomeMessage = {
      id: null,
      header: 'H',
      body: 'B',
      displayType: 0 as any,
      start: new Date(),
      end: new Date(),
    };

    const apiResponse: ApiResponse = { success: true, message: 'ok' } as any;

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.addNewMessage(payload).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);

    const req = httpMock.expectOne(`${service.baseUrl}add-message`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual({ message: payload });

    req.flush(apiResponse);

    expect(nextSpy).toHaveBeenCalledWith(apiResponse);
    expect(completeSpy).toHaveBeenCalled();

    // finalize off
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    expect(commonUtilsSpy.updateLoadingModal.calls.count()).toBe(2);
  });

  it('addNewMessage: should not emit when server returns null (filtered out)', () => {
    const payload: HomeMessage = {
      id: null,
      header: 'H',
      body: 'B',
      displayType: 0 as any,
      start: new Date(),
      end: new Date(),
    };

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.addNewMessage(payload).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    const req = httpMock.expectOne(`${service.baseUrl}add-message`);
    expect(req.request.method).toBe('POST');

    // emit null → should be filtered out, so no next emitted
    req.flush(null);

    expect(nextSpy).not.toHaveBeenCalled();
    expect(completeSpy).toHaveBeenCalled();

    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
  });

  it('addNewMessage: should call errorHandler on error and finalize', () => {
    const payload: HomeMessage = {
      id: null,
      header: 'H',
      body: 'B',
      displayType: 0 as any,
      start: new Date(),
      end: new Date(),
    };

    const safeReturn = {
      success: false,
      message: 'handled',
    } as unknown as ApiResponse;
    errorHandlerSpy.handleError.and.returnValue(of(safeReturn));

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.addNewMessage(payload).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    const req = httpMock.expectOne(`${service.baseUrl}add-message`);
    expect(req.request.method).toBe('POST');

    req.flush({ msg: 'bad' }, { status: 400, statusText: 'Bad Request' });

    // Error handler called with message context
    const args = errorHandlerSpy.handleError.calls.mostRecent().args;
    expect(args[2]).toContain('Home Message Service: New Message');

    // Emitted safe value (truthy), not error
    expect(nextSpy).toHaveBeenCalledWith(safeReturn);
    expect(completeSpy).toHaveBeenCalled();

    // Loading finalized
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
  });

  // --------------------------
  // editMessage
  // --------------------------
  it('editMessage: should PUT correct body, emit response, filter falsy, and finalize', () => {
    const payload: HomeMessage = {
      id: 7,
      header: 'Edit',
      body: 'Edited',
      displayType: 1 as any,
      start: new Date(),
      end: new Date(),
    };
    const apiResponse: ApiResponse = { success: true, message: 'ok' } as any;

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.editMessage(payload).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);

    const req = httpMock.expectOne(`${service.baseUrl}edit-message`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({ message: payload });

    req.flush(apiResponse);

    expect(nextSpy).toHaveBeenCalledWith(apiResponse);
    expect(completeSpy).toHaveBeenCalled();
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
  });

  it('editMessage: should call errorHandler on error and finalize', () => {
    const payload: HomeMessage = {
      id: 3,
      header: 'H',
      body: 'B',
      displayType: 0 as any,
      start: new Date(),
      end: new Date(),
    };

    const safeReturn = {
      success: false,
      message: 'handled',
    } as unknown as ApiResponse;
    errorHandlerSpy.handleError.and.returnValue(of(safeReturn));

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.editMessage(payload).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    const req = httpMock.expectOne(`${service.baseUrl}edit-message`);
    expect(req.request.method).toBe('PUT');

    req.flush({ msg: 'oops' }, { status: 500, statusText: 'Server Error' });

    const args = errorHandlerSpy.handleError.calls.mostRecent().args;
    expect(args[2]).toContain('Home Message Service: Edit Message');

    expect(nextSpy).toHaveBeenCalledWith(safeReturn);
    expect(completeSpy).toHaveBeenCalled();
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
  });

  // --------------------------
  // deleteMessage
  // --------------------------
  it('deleteMessage: should DELETE with id param, emit response, filter falsy, and finalize', () => {
    const apiResponse: ApiResponse = {
      success: true,
      message: 'deleted',
    } as any;

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.deleteMessage(42).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(true);

    const req = httpMock.expectOne(`${service.baseUrl}delete-message?id=42`);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.params.get('id')).toBe('42');

    req.flush(apiResponse);

    expect(nextSpy).toHaveBeenCalledWith(apiResponse);
    expect(completeSpy).toHaveBeenCalled();
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
  });

  it('deleteMessage: should call errorHandler with API_400 banner and finalize on error', () => {
    const safeReturn = {
      success: false,
      message: 'handled',
    } as unknown as ApiResponse;
    errorHandlerSpy.handleError.and.returnValue(of(safeReturn));

    const nextSpy = jasmine.createSpy('next');
    const completeSpy = jasmine.createSpy('complete');

    service.deleteMessage(99).subscribe({
      next: nextSpy,
      complete: completeSpy,
    });

    const req = httpMock.expectOne(`${service.baseUrl}delete-message?id=99`);
    expect(req.request.method).toBe('DELETE');
    expect(req.request.params.get('id')).toBe('99');

    req.flush({ msg: 'bad id' }, { status: 400, statusText: 'Bad Request' });

    const args = errorHandlerSpy.handleError.calls.mostRecent().args;
    expect(args[3]).toBe(BANNER_TYPE.API_400_ERROR);

    expect(nextSpy).toHaveBeenCalledWith(safeReturn);
    expect(completeSpy).toHaveBeenCalled();
    expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);
  });
});
