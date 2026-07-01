import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import {
  BehaviorSubject,
  catchError,
  filter,
  finalize,
  Observable,
  take,
} from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import {
  GetAllRolesResponse,
  GetAllUsers,
  GetUser,
  Role,
  UserAdmin,
} from 'src/app/core/models/admin/user-admin.model';
import { ApiResponse } from 'src/app/core/models/common/api.common.model';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);

  baseUrl = environment.apiUrl.concat('');

  private currentUserSubject$: BehaviorSubject<UserAdmin> = new BehaviorSubject(
    {} as UserAdmin,
  );

  getCurrentUser$(): Observable<UserAdmin> {
    return this.currentUserSubject$.asObservable();
  }

  setCurrentUser$(user: UserAdmin) {
    this.currentUserSubject$.next(user);
  }

  private userRoles$: BehaviorSubject<Role[]> = new BehaviorSubject(
    [] as Role[],
  );

  getUserRoles$(): Observable<Role[]> {
    return this.userRoles$.asObservable();
  }

  setUserRoles$(roles: Role[]) {
    this.userRoles$.next(roles);
  }

  /**
   *Get a list of all users
   *
   * @return {*}  {Observable<GetAllUsers>}
   * @memberof UserService
   */
  getAllUsers(
    locationCode?: string,
    isUserSearch?: boolean,
  ): Observable<GetAllUsers> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .get<GetAllUsers>(this.baseUrl.concat(''), {
        params: {
          isUserSearch: isUserSearch || false,
          locationCode: locationCode || '',
        },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetAllUsers>(
            error,
            error.status,
            'User Service: Get All Users',
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  /**
   *Get a specific user passing in the loginId.
   *Used mainly to get currently logged in user
   * @param
   * @return {*}  {Observable<GetUser>}
   * @memberof UserService
   */
  getUser(): Observable<GetUser> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<GetUser>(this.baseUrl.concat(''));
  }

  /**
   *Creates a new user with the passed in user and logged in user's id
   *
   * @param {UserAdmin} user
   * @return {*}  {Observable<any>}
   * @memberof UserService
   */
  createUser(user: UserAdmin): Observable<GetUser> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .post<GetUser>(this.baseUrl.concat(''), { user: user })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetUser>(
            error,
            error.status,
            'User Service: Create User',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
        filter((value) => !!value),
      );
  }

  /**
   *Edits passed in user with logged in user's id
   *
   * @param {UserAdmin} user
   * @return {*}  {Observable<any>}
   * @memberof UserService
   */
  editUser(user: UserAdmin): Observable<GetUser> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.put<GetUser>(this.baseUrl.concat(''), { user: user }).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetUser>(
          error,
          error.status,
          'User Service: Edit User',
          BANNER_TYPE.API_400_ERROR,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
      filter((value) => !!value),
    );
  }

  /**
   *Deletes passed in user with logged in user's id
   *
   * @param {string} userId
   * @return {*}  {Observable<any>}
   * @memberof UserService
   */
  deleteUser(userId: string): Observable<ApiResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http
      .delete<ApiResponse>(this.baseUrl.concat(''), {
        params: { loginId: userId },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ApiResponse>(
            error,
            error.status,
            'User Service: Delete User',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        filter((value) => !!value),
        finalize(() => {
          this.commonUtils.updateLoadingModal(false);
        }),
      );
  }

  getAllRoles(): Observable<GetAllRolesResponse> {
    this.commonUtils.updateLoadingModal(true);
    return this.http.get<GetAllRolesResponse>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        //Since this api is a prerequisite for EVERY other api.  If this fails
        //we should show a different error then the standard error message
        this.errorHandler.handleError<GetAllRolesResponse>(
          error,
          null,
          'User Service: Get All Roles',
          BANNER_TYPE.ROLES_UNSUCCESSFUL,
          {} as GetAllRolesResponse,
        ),
      ),
      finalize(() => {
        this.commonUtils.updateLoadingModal(false);
      }),
    );
  }
}
