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
import { map, take } from 'rxjs/operators';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { MOCK_ALL_ROLES } from 'src/app/components/shared/modal/profile-modal/profile-modal.constants';
import { UserRoles } from '../../enums';
import { Language } from '../../models/languages.model';
import { CommonUtils } from '../../utils/common/common.utils';
import { ErrorhandleService } from '../error-handling/error-handle/errorhandle.service';
import { UserService } from './user.service';

describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockUser = {
    version: 2,
    loginId: 'CW00000420',
    familyName: 'Nalluri',
    givenName: 'Srilakshmi',
    email: 'CW000004208@ups.com',
    enabled: false,
    location: '1234',
    locationGroup: '999TEST',
    userType: 'H',
    defaultLanguage: Language.ENGLISH,
    roleName: UserRoles.ADMIN,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        UserService,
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

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    errorHandleSpy = TestBed.inject(
      ErrorhandleService,
    ) as jasmine.SpyObj<ErrorhandleService>;
    errorHandleSpy.handleError.and.returnValue(of(true));
    httpMock = TestBed.inject(HttpTestingController);
    service = TestBed.inject(UserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  describe('getAllUsers', () => {
    it('should get all users', () => {
      service.getAllUsers().subscribe((event) => {
        expect(event.response.users).toEqual([mockUser]);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-users`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { users: [mockUser] } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should get all users for given location', () => {
      service.getAllUsers('NHLEE').subscribe((event) => {
        expect(event.response.users).toEqual([mockUser]);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}get-users?locationCode=NHLEE`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { users: [mockUser] } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-users`;
      service.getAllUsers().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'User Service: Get All Users',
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

  describe('deleteUser', () => {
    it('should delete user', () => {
      service.deleteUser('1').subscribe((event) => {
        expect(event).toEqual({
          message: 'User deleted sucessfully',
          code: 200,
        });
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(
        `${service.baseUrl}delete-user?deleteUserId=${1}`,
      );
      expect(request.request.method).toBe('DELETE');
      request.flush({ message: 'User deleted sucessfully', code: 200 });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}delete-user?deleteUserId=${1}`;
      service.deleteUser('1').subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'User Service: Delete User',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('setCurrentUser$', () => {
    it('should set current user', () => {
      service.setCurrentUser$(mockUser);
      service
        .getCurrentUser$()
        .pipe(
          take(1),
          map((user) => {
            expect(user).toEqual(mockUser);
          }),
        )
        .subscribe();
    });
  });

  describe('createUser', () => {
    it('should create new user', () => {
      service.createUser(mockUser).subscribe((event) => {
        expect(event.response.user).toEqual(mockUser);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(`${service.baseUrl}add-user`);
      expect(request.request.method).toBe('POST');
      request.flush({ response: { user: mockUser } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}add-user`;
      service.createUser(mockUser).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'User Service: Create User',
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

  describe('editUser', () => {
    it('should edit new user', () => {
      service.editUser(mockUser).subscribe((event) => {
        expect(event.response.user).toEqual(mockUser);
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      });
      const request = httpMock.expectOne(`${service.baseUrl}edit-user`);
      expect(request.request.method).toBe('PUT');
      request.flush({ response: { user: mockUser } });
      httpMock.verify();

      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}edit-user`;
      service.editUser(mockUser).subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'User Service: Edit User',
        );
      });
      httpMock
        .expectOne(url)
        .flush('test', { status: 400, statusText: 'Bad Request' });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });
  });

  describe('getAllRoles', () => {
    it('should get all roles', () => {
      service.getAllRoles().subscribe((event) => {
        expect(event.response.roles).toEqual(MOCK_ALL_ROLES.response.roles);
      });
      const request = httpMock.expectOne(`${service.baseUrl}getallroles`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: MOCK_ALL_ROLES.response });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}getallroles`;
      service.getAllRoles().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          null,
          'User Service: Get All Roles',
          BANNER_TYPE.ROLES_UNSUCCESSFUL,
          Object({}),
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
