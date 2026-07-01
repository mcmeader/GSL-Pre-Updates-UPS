import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import type {
  AddLocationGroupPayload,
  AddLocationGroupResponse,
  CurrentLocation,
  GetAllCountries,
  GetAllTimezones,
  GetLinkedSitesByGroup,
  GetLocationGroups,
  GetLocationProfile,
  GetLocationsByGroup,
  LocationGroup,
  LocationProfile,
  PostLocationProfileResponse,
  UpdateLocationGroupPayload,
  UpdateLocationGroupResponse,
} from '@models/admin/location-admin.model';
import type { Observable } from 'rxjs';
import { BehaviorSubject, catchError, filter, map, of, take } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { environment } from 'src/app/environments/environment';
import { ErrorhandleService } from '../../error-handling/error-handle/errorhandle.service';

@Injectable({
  providedIn: 'root',
})
export class LocationService {
  private readonly http = inject(HttpClient);
  private readonly errorHandler = inject(ErrorhandleService);
  private readonly baseUrl = environment.apiUrl.concat('');
  // private subject for tracking current location
  private readonly currentLocationSubj$: BehaviorSubject<CurrentLocation> =
    new BehaviorSubject({
      groupCode: '',
    } as CurrentLocation);
  // private subject for tracking location profile changes
  private readonly currentProfileState$: BehaviorSubject<LocationProfile> =
    new BehaviorSubject({} as LocationProfile);
  // private subject for providing location groups
  private readonly locationGroups$: BehaviorSubject<LocationGroup[]> =
    new BehaviorSubject([] as LocationGroup[]);
  // private subject for providing edited location value
  private readonly editedLocation$ =
    new BehaviorSubject<LocationProfile | null>(null);
  getCurrentLocation$(): Observable<CurrentLocation> {
    return this.currentLocationSubj$.asObservable();
  }
  setCurrentLocation$(newValue: CurrentLocation | undefined) {
    if (newValue) {
      this.currentLocationSubj$.next(newValue);
    }
  }
  getProfileState$(): Observable<LocationProfile> {
    return this.currentProfileState$.asObservable();
  }
  setProfileState$(newValue: LocationProfile) {
    this.currentProfileState$.next(newValue);
  }
  getLocationGroups$(): Observable<LocationGroup[]> {
    return this.locationGroups$.asObservable();
  }
  setLocationGroups$(newValue: LocationGroup[]) {
    this.locationGroups$.next(newValue);
  }
  getEditedLocation$(): Observable<LocationProfile | null> {
    return this.editedLocation$.asObservable();
  }
  setEditedLocation$(newValue: LocationProfile) {
    this.editedLocation$.next(newValue);
  }

  getAllCountries(): Observable<GetAllCountries> {
    return this.http.get<GetAllCountries>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetAllCountries>(
          error,
          error.status,
          'Location Service: Get All Countries',
          BANNER_TYPE.COUNTRY_ERROR,
        ),
      ),
      map((val) => {
        const regex = /^[a-zA-Z]+$/;
        const newResponse = val.response.country.filter(
          (val) => val.isoCode.length > 1 && regex.test(val.isoCode),
        );
        return { ...val, response: { country: newResponse } };
      }),
    );
  }

  getAllTimezones(): Observable<GetAllTimezones> {
    return this.http.get<GetAllTimezones>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetAllTimezones>(
          error,
          error.status,
          'Location Service: Get All Timezones',
          BANNER_TYPE.TIMEZONE_ERROR,
        ),
      ),
    );
  }

  getLocationsByGroup(
    groupCode: number | null,
    isAdminSearch: boolean,
  ): Observable<GetLocationsByGroup> {
    let obs$;
    if (groupCode === null && isAdminSearch) {
      obs$ = this.http.get<GetLocationsByGroup>(this.baseUrl.concat(''), {
        params: { isAdminSearch: isAdminSearch },
      });
    } else if (groupCode !== null && !isAdminSearch) {
      obs$ = this.http.get<GetLocationsByGroup>(this.baseUrl.concat(''), {
        params: { groupId: groupCode, isAdminSearch: false },
      });
    } else {
      obs$ = of();
    }

    return obs$.pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetLocationsByGroup>(
          error,
          error.status,
          'Location Service: Get Locations By Group',
          BANNER_TYPE.TABLE_DATA_ERROR,
        ),
      ),
    );
  }

  getLocationProfile(
    locationCode: string | null,
  ): Observable<GetLocationProfile> {
    let observable$;
    if (locationCode !== null) {
      observable$ = this.http.get<GetLocationProfile>(this.baseUrl.concat(''), {
        params: { locationCode: locationCode },
      });
    } else {
      observable$ = this.http.get<GetLocationProfile>(this.baseUrl.concat(''));
    }
    return observable$.pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetLocationProfile>(
          error,
          error.status,
          'Location Service: Get Location Profile',
          BANNER_TYPE.LOCATION_PROFILE_ERROR,
        ),
      ),
    );
  }

  getLinkedSitesByGroup(
    locationGroup: string,
    errorBanner = BANNER_TYPE.GROUP_LINKED_SITES_ERROR,
  ): Observable<GetLinkedSitesByGroup> {
    return this.http
      .get<GetLinkedSitesByGroup>(this.baseUrl.concat(''), {
        params: { groupCode: locationGroup },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<GetLinkedSitesByGroup>(
            error,
            error.status,
            'Location Service: Get Linked Sites By Group',
            errorBanner,
          ),
        ),
      );
  }

  addLocation(
    location: LocationProfile,
  ): Observable<PostLocationProfileResponse> {
    return this.http
      .post<PostLocationProfileResponse>(this.baseUrl.concat(''), location)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<PostLocationProfileResponse>(
            error,
            error.error.code,
            'Location Service: Add Location',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  updateLocation(
    location: LocationProfile,
    code: string,
  ): Observable<PostLocationProfileResponse> {
    return this.http
      .post<PostLocationProfileResponse>(this.baseUrl.concat(''), location, {
        params: { locationCode: code },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<PostLocationProfileResponse>(
            error,
            error.status,
            'Location Service: Update Location',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  updateLocationGroup(
    locationGroup: string | undefined,
    body: UpdateLocationGroupPayload,
  ): Observable<UpdateLocationGroupResponse> {
    if (locationGroup) {
      return this.http
        .put<UpdateLocationGroupResponse>(
          `${this.baseUrl.concat('')}?locationGroup=${locationGroup}`,
          body,
        )
        .pipe(
          take(1),
          catchError((error) =>
            this.errorHandler.handleError<UpdateLocationGroupResponse>(
              error,
              error.status,
              'Location Service: Update Location Group',
              BANNER_TYPE.API_400_ERROR,
            ),
          ),

          filter((value) => !!value),
        );
    } else {
      return of();
    }
  }

  addLocationGroup(body: AddLocationGroupPayload) {
    return this.http
      .post<AddLocationGroupResponse>(`${this.baseUrl.concat('')}`, body)
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<AddLocationGroupResponse>(
            error,
            error.status,
            'Location Service: Add Location Group',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),
      );
  }

  deleteLocationGroup(group: LocationGroup, deletedById: string) {
    return this.http
      .delete<AddLocationGroupResponse>(`${this.baseUrl.concat('')}`, {
        headers: { loginId: deletedById },
        params: { groupId: group.id },
      })
      .pipe(
        take(1),
        catchError((error) =>
          this.errorHandler.handleError<AddLocationGroupResponse>(
            error,
            error.status,
            'Location Service: Delete Location Group',
            BANNER_TYPE.API_400_ERROR,
          ),
        ),

        filter((value) => !!value),
      );
  }

  getLocationGroups(): Observable<GetLocationGroups> {
    return this.http.get<GetLocationGroups>(this.baseUrl.concat('')).pipe(
      take(1),
      catchError((error) =>
        this.errorHandler.handleError<GetLocationGroups>(
          error,
          error.status,
          'Location Service: Get LocationGroups',
          BANNER_TYPE.LOCATION_GROUPS_ERROR,
        ),
      ),
    );
  }
}
