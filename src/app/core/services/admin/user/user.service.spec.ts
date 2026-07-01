import {
  HttpErrorResponse,
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { UserRoles } from 'src/app/core/enums';
import {
  GetAllRolesResponse,
  GetUser,
  UserAdmin,
} from 'src/app/core/models/admin/user-admin.model';
import { DEFAULT_LANGUAGE } from 'src/app/core/models/languages.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';
import { UserService } from './user.service';

export const MOCK_ALL_ROLES: GetAllRolesResponse = {
  code: 200,
  status: 'success',
  response: {
    roles: [
      {
        id: 32,
        version: 0,
        roleName: 'ROLE_HD',
        rolePriority: '60',
      },
      {
        id: 625312,
        version: 14,
        roleName: 'ROLE_GROUPMANAGER',
        rolePriority: '50',
      },
      {
        id: 27,
        version: 80,
        roleName: 'ROLE_USER',
        rolePriority: '20',
      },
      {
        id: 28,
        version: 5,
        roleName: 'ROLE_LOCMGR',
        rolePriority: '30',
      },
      {
        id: 29,
        version: 2,
        roleName: 'ROLE_GROUP',
        rolePriority: '40',
      },
      {
        id: 2001533,
        version: 0,
        roleName: 'ROLE_RETAIL',
        rolePriority: '10',
      },
      {
        id: 31,
        version: 430,
        roleName: 'ROLE_ADMIN',
        rolePriority: '70',
      },
      {
        id: 58748946,
        version: 27,
        roleName: 'ROLE_GROUPADMIN',
        rolePriority: '65',
      },
      {
        id: 15,
        version: 0,
        roleName: 'ROLE_REPORTS',
        rolePriority: '55',
      },
    ],
  },
};
describe('UserService', () => {
  let service: UserService;
  let httpMock: HttpTestingController;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let errorHandleSpy: jasmine.SpyObj<ErrorhandleService>;

  const mockUser: UserAdmin = {
    version: 2,
    loginId: 'CW00000420',
    familyName: 'Nalluri',
    givenName: 'Srilakshmi',
    email: 'CW000004208@ups.com',
    enabled: false,
    locationCode: '1234',
    locationId: 1234,
    locationName: '1234',
    locationGroupCode: '999TEST',
    locationGroupId: 999,
    locationGroupName: '999TEST',
    sciIndicator: 0,
    userType: 'H',
    defaultLanguage: DEFAULT_LANGUAGE,
    roleName: UserRoles.ADMIN,
    handheldSupervisor: true,
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [],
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
  });
  beforeEach(() => {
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
      const request = httpMock.expectOne(
        `${service.baseUrl}get-users?isUserSearch=${false}&locationCode=`,
      );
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
        `${service.baseUrl}get-users?isUserSearch=${false}&locationCode=NHLEE`,
      );
      expect(request.request.method).toBe('GET');
      request.flush({ response: { users: [mockUser] } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-users?isUserSearch=${false}&locationCode=`;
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

  describe('getUser', () => {
    it('should get user details', () => {
      service.getUser().subscribe((event) => {
        expect(event.response.user).toEqual(mockUser);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-user`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { user: mockUser } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should get user details', () => {
      service.getUser().subscribe((event) => {
        expect(event.response.user).toEqual(mockUser);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-user`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: { user: mockUser } });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-user`;
      service.getUser().subscribe(() => {
        expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
        expect(errorHandleSpy.handleError).toHaveBeenCalledWith(
          new HttpErrorResponse({
            error: 'test',
            url: url,
            status: 400,
            statusText: 'Bad Request',
          }),
          400,
          'User Service: Get User',
          BANNER_TYPE.GET_CURRENT_USER_ERROR,
          {} as GetUser,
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
        `${service.baseUrl}delete-user?loginId=${1}`,
      );
      expect(request.request.method).toBe('DELETE');
      request.flush({ message: 'User deleted sucessfully', code: 200 });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}delete-user?loginId=${1}`;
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

  describe('getAllRoles', () => {
    it('should get all roles', () => {
      service.getAllRoles().subscribe((event) => {
        expect(event.response.roles).toEqual(MOCK_ALL_ROLES.response.roles);
      });
      const request = httpMock.expectOne(`${service.baseUrl}get-all-roles`);
      expect(request.request.method).toBe('GET');
      request.flush({ response: MOCK_ALL_ROLES.response });
      httpMock.verify();
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });

    it('should call error handler with correct info if an error is thrown', () => {
      const url = `${service.baseUrl}get-all-roles`;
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
          {} as GetAllRolesResponse,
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
