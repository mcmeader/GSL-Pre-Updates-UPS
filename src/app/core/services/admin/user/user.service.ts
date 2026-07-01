import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import type { ApiResponse } from "@common-models/api.common.model";
import type {
  GetAllRolesResponse,
  GetAllUsers,
  GetUser,
  Role,
  UserAdmin,
} from "@models/admin/user-admin.model";
import { CommonUtils } from "@utils/common/common.utils";
import type { Observable } from "rxjs";
import { BehaviorSubject, catchError, filter, take } from "rxjs";
import { BANNER_TYPE } from "src/app/components/banner/banner.constants";
import { environment } from "src/app/environments/environment";
import { ErrorhandleService } from "../../error-handling/error-handle/errorhandle.service";

@Injectable({
  providedIn: "root",
})
export class UserService {
  private readonly http = inject(HttpClient);
  private readonly commonUtils = inject(CommonUtils);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat("");
  private currentUserSubject$: BehaviorSubject<UserAdmin> = new BehaviorSubject(
    {} as UserAdmin,
  );
  private userRoles$: BehaviorSubject<Role[]> = new BehaviorSubject(
    [] as Role[],
  );
  getCurrentUser$(): Observable<UserAdmin> {
    return this.currentUserSubject$.asObservable();
  }
  setCurrentUser$(user: UserAdmin) {
    this.currentUserSubject$.next(user);
  }
  getUserRoles$(): Observable<Role[]> {
    return this.userRoles$.asObservable();
  }
  setUserRoles$(roles: Role[]) {
    this.userRoles$.next(roles);
  }
  getAllUsers(
    locationCode?: string,
    isUserSearch?: boolean,
  ): Observable<GetAllUsers> {
    return this.http
      .get<GetAllUsers>(this.baseUrl.concat(""), {
        params: {
          isUserSearch: isUserSearch || false,
          locationCode: locationCode || "",
        },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetAllUsers>(
            error,
            error.status,
            "User Service: Get All Users",
            BANNER_TYPE.TABLE_DATA_ERROR,
          ),
        ),
      );
  }

  createUser(user: UserAdmin): Observable<GetUser> {
    return this.http
      .post<GetUser>(this.baseUrl.concat(""), { user: user })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetUser>(
            error,
            error.status,
            "User Service: Create User",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),

        filter((value) => !!value),
      );
  }

  deleteUser(userId: string): Observable<ApiResponse> {
    return this.http
      .delete<ApiResponse>(this.baseUrl.concat(""), {
        params: { loginId: userId },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<ApiResponse>(
            error,
            error.status,
            "User Service: Delete User",
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
        filter((value) => !!value),
      );
  }

  editUser(user: UserAdmin): Observable<GetUser> {
    return this.http.put<GetUser>(this.baseUrl.concat(""), { user: user }).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetUser>(
          error,
          error.status,
          "User Service: Edit User",
          BANNER_TYPE.API_400_ERROR,
        ),
      ),

      filter((value) => !!value),
    );
  }

  getAllRoles(): Observable<GetAllRolesResponse> {
    return this.http.get<GetAllRolesResponse>(this.baseUrl.concat("")).pipe(
      take(1),
      catchError((error) =>
        //Since this api is a prerequisite for EVERY other api.  If this fails
        //we should show a different error then the standard error message
        this.errorHandler.handleError<GetAllRolesResponse>(
          error,
          null,
          "User Service: Get All Roles",
          BANNER_TYPE.ROLES_UNSUCCESSFUL,
          {} as GetAllRolesResponse,
        ),
      ),
    );
  }

  getUser(): Observable<GetUser> {
    return this.http.get<GetUser>(this.baseUrl.concat(""));
  }
}
