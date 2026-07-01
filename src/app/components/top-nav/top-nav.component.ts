import { HttpErrorResponse } from '@angular/common/http';
import {
  Component,
  DestroyRef,
  ElementRef,
  inject,
  OnInit,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormsModule } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';
import { AuthenticationService } from '@auth/authentication.service';
import { Screens } from '@enums/role-permissions.enum';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { UserRoles } from '@enums/user-roles.enum';
import {
  IonButton,
  IonButtons,
  IonIcon,
  IonInput,
  IonItem,
  IonMenu,
} from '@ionic/angular/standalone';
import {
  CurrentLocation,
  GetLocationProfile,
  LinkedSite,
  LocationGroup,
} from '@models/admin/location-admin.model';
import { GetUser, UserAdmin } from '@models/admin/user-admin.model';
import { PackageStatusDetails } from '@models/package-status-details.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { ErrorhandleService } from '@services/error-handling/error-handle/errorhandle.service';
import { PackageStatusService } from '@services/package-status/package-status.service';
import { PackageStatusDetailsComponent } from '@shared/modal/package-status-details/package-status-details.component';
import { ProfileModalComponent } from '@shared/modal/profile-modal/profile-modal.component';
import { FORM_STATUS } from '@shared/modal/profile-modal/profile-modal.constants';
import { FilterByCodePipe } from '@shared/pipes/filter-by-code/filter-by-code.pipe';
import { CommonUtils } from '@utils/common/common.utils';
import { LocationPermissionUtils } from '@utils/permissions/location-permissions/location-permissions.utils';
import { ScreenPermissionsUtils } from '@utils/permissions/screen-permissions/screen-permissions.utils';
import { UserProfilePermissionUtils } from '@utils/permissions/user-profile-permissions/user-profile-permissions.utils';
import {
  catchError,
  filter,
  map,
  Observable,
  of,
  skip,
  switchMap,
  take,
  tap,
} from 'rxjs';
import { BANNER_TYPE } from '../banner/banner.constants';
import { DISPLAY_CONSTANTS } from './top-nav.constants';

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.scss'],
  imports: [
    FilterByCodePipe,
    FormsModule,
    IonButton,
    IonButtons,
    IonIcon,
    IonInput,
    IonItem,
    MatMenuModule,
  ],
})
export class TopNavComponent implements OnInit {
  private readonly destroy = inject(DestroyRef);
  private readonly dialog = inject(MatDialog);
  updateUser = output();

  commonUtils = inject(CommonUtils);
  permissions = inject(ScreenPermissionsUtils);
  authService = inject(AuthenticationService);
  userService = inject(UserService);
  locationService = inject(LocationService);
  userProfileUtils = inject(UserProfilePermissionUtils);
  route = inject(Router);
  errorHandler = inject(ErrorhandleService);

  private readonly packageStatusService = inject(PackageStatusService);
  locationProfileUtils = inject(LocationPermissionUtils);

  readonly drawer = viewChild<ElementRef<IonMenu>>('drawer');
  readonly groupSearchRef = viewChild<IonInput>('locationGroupSearch');
  readonly locationSearchRef = viewChild<IonInput>('locationSearch');

  readonly DISPLAY = DISPLAY_CONSTANTS;
  readonly SCREENS = Screens;

  currentLocation = signal<CurrentLocation | undefined>(undefined);
  linkedSites = signal<LinkedSite[]>([]);
  locationGroups = signal<LocationGroup[]>([]);
  userDisplayName = signal(DISPLAY_CONSTANTS.LOADING_TEXT);

  currentUser!: UserAdmin | undefined;
  sciIndicator!: number;
  userRole!: UserRoles;
  groupSearch: string = '';
  searchQuery = '';
  siteSearch: string = '';

  ngOnInit(): void {
    // linked sites and location depend on user state
    // these props need to be updated on user change
    this.userService
      .getCurrentUser$()
      .pipe(
        skip(1),
        takeUntilDestroyed(this.destroy),
        catchError(() => {
          return of();
        }),
        filter((val) => !!val),
        switchMap((emitUser) => {
          this.setUserInfo(emitUser);
          if (
            this.userProfileUtils.canEditUserLocationGroup(emitUser.roleName)
          ) {
            return this.getLocationGroups();
          } else {
            return of();
          }
        }),
      )
      .subscribe();

    this.locationService
      .getCurrentLocation$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((value) => !!value),
      )
      .subscribe((newLocation) => {
        if (
          newLocation?.location?.locationDetails?.code &&
          this.currentLocation()?.location?.locationDetails?.code
        ) {
          if (
            newLocation.groupCode != this.currentLocation()?.groupCode ||
            newLocation.location.locationDetails?.code !=
              this.currentLocation()?.location?.locationDetails?.code
          ) {
            this.updateCurrentUser(newLocation);
          }
        }
      });
  }

  gotoProfile(): void {
    const dialogRef = this.dialog.open(ProfileModalComponent, {
      width: '52rem',
      disableClose: true,
      data: {
        data: { ...this.currentUser } as UserAdmin,
        formStatus: FORM_STATUS.VIEW_EDIT,
        showButton: true,
        isOwnProfile: true,
      },
    });

    dialogRef.afterClosed().subscribe((status) => {
      if (status?.message === 'Update Successful') {
        this.userService
          .getUser()
          .pipe(
            take(1),
            map((getUser) => {
              if (getUser.response.user) {
                this.userService.setCurrentUser$(getUser.response.user);
              }
            }),
            catchError((error: HttpErrorResponse) => {
              if (
                error.status === 401 &&
                (error.error?.message as string)
                  .toLowerCase()
                  .startsWith('invalid user')
              ) {
                this.route.navigate(['login'], {
                  queryParams: {
                    userId: (error.error?.message as string).slice(13),
                  },
                });
                return of();
              }
              return this.errorHandler.handleError<GetUser>(
                error,
                error.status,
                'User Service: Get User',
                BANNER_TYPE.GET_CURRENT_USER_ERROR,
                undefined,
              );
            }),
          )
          .subscribe();
      }
    });
  }

  handleGroupChange(code: string): void {
    this.commonUtils.updateBanner(false);
    if (code !== '' && code !== this.currentLocation()?.groupCode) {
      this.locationService
        .getLinkedSitesByGroup(code)
        .pipe(
          take(1),
          switchMap((data) => {
            const linkedSites = data?.response?.linkedSitesPerGroup || [];
            linkedSites.sort((a, b) => a.code.localeCompare(b.code));
            this.linkedSites.set(linkedSites);
            if (this.linkedSites.length > 0) {
              return this.locationService
                .getLocationProfile(this.linkedSites()[0]?.code ?? '')
                .pipe(takeUntilDestroyed(this.destroy));
            } else {
              this.commonUtils.updateBannerType(BANNER_TYPE.NO_LOCATIONS);
              return of(false);
            }
          }),
          filter((value) => !!value),
        )
        .subscribe((returnValue) => {
          this.locationService.setCurrentLocation$({
            groupCode: code,
            location: (returnValue as GetLocationProfile).response,
          });
        });
    }
  }

  handleLocationChange(code: string): void {
    this.commonUtils.updateBanner(false);
    if (
      code !== '' &&
      code !== this.currentLocation()?.location?.locationDetails?.code
    ) {
      this.locationService
        .getLocationProfile(code)
        .pipe(takeUntilDestroyed(this.destroy))
        .subscribe((returnValue) => {
          this.locationService.setCurrentLocation$({
            groupCode: this.currentLocation()?.groupCode ?? '',
            location: returnValue.response,
          });
        });
    }
  }

  openLocation(): void {
    //Change this when running zoneless
    setTimeout(() => this.locationSearchRef()?.setFocus(), 100);
  }

  openLocationGroup(): void {
    //Change this when running zoneless
    setTimeout(() => this.groupSearchRef()?.setFocus(), 100);
  }

  openPackageTrackingPopup(): void {
    this.packageStatusService
      .getPackageStatus(this.searchQuery)
      .pipe(take(1))
      .subscribe((packageStatusResponse) => {
        const packageStatus = packageStatusResponse?.response || null;
        if (packageStatus) {
          const packageStatusDetails: PackageStatusDetails = {
            trackingNumber: packageStatus.tracknum,
            reason: packageStatus.smartValues?.reason || '',
            equipmentNumber: packageStatus.uld,
            scanTime: packageStatus.scanTime,
            destination: packageStatus.smartValues?.destCountry || '',
            sortCode:
              packageStatus.smartValues?.code ||
              packageStatus.smartValues?.intlsortCode ||
              '',
            equipmentType: packageStatus.uldType,
            movement: packageStatus.movement,
            userId: packageStatus.userName,
            loadChart: packageStatus.loadChart,
            status: packageStatus.status,
            sortDate: packageStatus.smartValues?.sortDate || '',
            loadKey: packageStatus.loadKey,
            flex: packageStatus.flex,
            childLoad: packageStatus.smartValues?.childLoadChart || '',
          };
          this.openPackageStatusPopup(
            packageStatusDetails,
            !!packageStatus?.smartValues || false,
          );
        }
      });
  }

  openPackageStatusPopup(
    packageStatusDetails: PackageStatusDetails,
    isSmartValue: boolean,
  ) {
    const dialogRef = this.dialog.open(PackageStatusDetailsComponent, {
      width: '50rem',
      disableClose: true,
      data: {
        trackingNumber: this.searchQuery,
        packageStatusDetails,
        isSmartValue,
      },
    });
    dialogRef?.afterClosed().subscribe(() => {
      this.searchQuery = '';
    });
  }

  paste(): void {
    this.searchQuery.trim();
    this.openPackageTrackingPopup();
  }

  pressKey($event: KeyboardEvent): void {
    if ($event.key === 'Enter') {
      // need to update event handling here to get text from the search field
      if (this.searchQuery.length === 0) {
        return;
      }
      this.openPackageTrackingPopup();
    } else {
      this.commonUtils.preventSpecialCharacters(
        $event,
        SpecialCharacters.ALPHABET_NUMBER_NO_SPACE,
      );
    }
  }

  showSiteControls(code: string): boolean {
    // disabling this until we clarify what is expected
    const validCode = (code && code.length > 0) || false;
    const permission = this.currentUser?.roleName === UserRoles.ADMIN || false; // update this once details for min role are clarified by Farrakh / Almando
    return validCode && permission;
  }

  toggleDrawer(): void {
    // check allow flag and toggle only if not on login page
    if (!this.route.url.includes('/login')) {
      if (this.authService.allowDrawerToggle()) {
        this.authService.isDrawerOpen$
          .asObservable()
          .pipe(
            take(1),
            tap((val) => {
              this.authService.isDrawerOpen$.next(!val);
            }),
          )
          .subscribe();
      }
    }
  }

  get canEditProfile(): any {
    const role = this.currentUser?.roleName;
    return this.userProfileUtils.canSeeOwnProfile(role);
  }

  private getLinkedSitesByGroup(user: UserAdmin) {
    if (this.userProfileUtils.canEditUserLocation(user.roleName)) {
      this.locationService
        .getLinkedSitesByGroup(user.locationGroupCode || '')
        .pipe(take(1))
        .subscribe((getSites) => {
          this.linkedSites.set(
            this.commonUtils.sortLinkedSite(
              getSites?.response?.linkedSitesPerGroup,
            ) as LinkedSite[],
          );
        });
    } else {
      this.linkedSites.set([]);
    }
  }

  private getLocationGroups(): Observable<any> {
    return this.locationService.getLocationGroups().pipe(
      take(1),
      tap((getGroups) => {
        const sortedGroups = this.commonUtils.sortLinkedSite(
          getGroups?.response,
        ) as LocationGroup[];
        this.locationGroups.set(sortedGroups);
        this.locationService.setLocationGroups$(sortedGroups);
      }),
    );
  }

  private getLocationProfile(user: UserAdmin): void {
    this.locationService
      .getLocationProfile(null)
      .pipe(take(1))
      .subscribe((getProfile) => {
        this.currentLocation.set({
          groupCode: this.currentUser?.locationGroupCode || '',
          location: getProfile?.response,
        });
        this.locationService.setCurrentLocation$(this.currentLocation());
        this.getLinkedSitesByGroup(user);
      });
  }

  private setUserInfo(user: UserAdmin): void {
    if (user?.roleName && user?.locationGroupCode && user?.locationCode) {
      this.currentUser = user;
      this.userRole = this.currentUser?.roleName || '';
      this.sciIndicator = user.sciIndicator ?? 0;
      this.userDisplayName.set(
        this.currentUser.familyName.concat(', ', this.currentUser.givenName),
      );
    }

    if (
      user.locationCode !==
        this.currentLocation()?.location?.locationDetails?.code ||
      user.locationGroupCode !== this.currentLocation()?.groupCode
    ) {
      this.getLocationProfile(user);
    }
  }

  private updateCurrentUser(newLocation: CurrentLocation) {
    // persist site change to user
    const user = { ...(this.currentUser as UserAdmin) };
    user.locationCode =
      newLocation?.location?.locationDetails?.code ?? user.locationCode;
    user.locationGroupCode = newLocation.groupCode;
    user.locationId =
      newLocation?.location?.locationDetails?.id ?? user.locationId;
    if (this.locationGroups) {
      user.locationGroupId =
        this.locationGroups().find(
          (group) => group.code === newLocation.groupCode,
        )?.id ?? user.locationGroupId;
    }
    this.userService
      .editUser(user)
      .pipe(take(1))
      .subscribe(() => {
        // TODO work with back-end to return copy of updated user here
        // instead of recycling front-end copy of changes without knowing
        // that db was successful.
        if (user.locationGroupCode && newLocation.location) {
          this.currentUser = user;
          this.currentLocation.set({
            groupCode: user.locationGroupCode,
            location: newLocation.location,
          });
          this.userService.setCurrentUser$(user);
        }
      });
  }
}
