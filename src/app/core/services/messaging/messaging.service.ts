import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, finalize, Observable, take } from 'rxjs';
import { Message } from '../../models/message.model';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class MessagingService {
  httpOptions = {
    headers: new HttpHeaders({
      'Content-type': 'application/JSON',
    }),
  };

  constructor(
    private http: HttpClient,
    private errorhandle: ErrorhandleService,
    private commonUtils: CommonUtils,
  ) {}

  apiURL = '';

  /**
   *TO IMPLEMENT:
   *Creates a new message, with the passed in model
   * @param {Message} message
   * @return {*}  {Observable<Message>}
   * @memberof MessagingService
   */
  newMessage(message: Message): Observable<Message> {
    this.commonUtils.updateLoadingModal(true);
    const fullpath = `${this.apiURL}/newMessage?Message=${message.id}`;
    return this.http.post<Message>(fullpath, this.httpOptions).pipe(
      take(1),
      catchError((error) =>
        this.errorhandle.handleError<Message>(
          error,
          400,
          'Message Service: New Message',
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   *TO IMPLEMENT:
   *Gets all messages from the passed in location
   * @param {string} location
   * @return {*}  {Observable<Message>}
   * @memberof MessagingService
   */
  messagesByLocation(location: string): Observable<Message> {
    this.commonUtils.updateLoadingModal(true);
    const fullpath = `${this.apiURL}/messagesByLocation?Location=${location}`;
    return this.http.get<Message>(fullpath, this.httpOptions).pipe(
      take(1),
      catchError((error) =>
        this.errorhandle.handleError<Message>(
          error,
          400,
          'Message Service: Get Messages By Location',
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }

  /**
   *TO IMPLEMENT:
   *Gets all messages with the passed in location and route
   * @param {string} location
   * @param {string} route
   * @return {*}  {Observable<Message>}
   * @memberof MessagingService
   */
  messagesByRoute(location: string, route: string): Observable<Message> {
    this.commonUtils.updateLoadingModal(true);
    const fullpath = `${this.apiURL}/messagesByRoute?Location=${location}&Route=${route}`;
    return this.http.get<Message>(fullpath, this.httpOptions).pipe(
      take(1),
      catchError((error) =>
        this.errorhandle.handleError<Message>(
          error,
          400,
          'Message Service: Get Messages By Route',
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
}
