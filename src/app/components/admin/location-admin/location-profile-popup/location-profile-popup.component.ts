import type { OnInit } from '@angular/core';
import {
  Component,
  DestroyRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import type { SegmentValue } from '@ionic/angular/standalone';
import {
  IonLabel,
  IonRow,
  IonSegment,
  IonSegmentButton,
} from '@ionic/angular/standalone';
import type {
  Country,
  LocationGroup,
  LocationProfile,
} from '@models/admin/location-admin.model';
import type { UserAdmin } from '@models/admin/user-admin.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import type { IOption } from '@shared/form/form-select/form-select.model';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import { ModalFrameComponent } from '@shared/modal/modal-frame/modal-frame.component';
import { BUTTON_TYPES } from '@shared/modal/modal-frame/modal-frame.constants';
import { CommonPopupUtils } from '@utils/common-popups/common-popup.utils';
import { LocationFormUtil } from '@utils/location-form/location-form.utils';
import type { Observable } from 'rxjs';
import { map, switchMap, take } from 'rxjs';
import {
  BUTTON_TEXT,
  CANCEL_MODAL,
  CONSTS,
  TABS,
} from './location-profile-popup.constants';
import type { ProfileBundle } from './location-profile.model';
import { ConfigurationComponent } from './segments/configuration/configuration.component';
import { GroupComponent } from './segments/group/group.component';
import { LocationFormComponent } from './segments/location-form/location-form.component';

/** LocationProfilePopupComponent
 * This component is responsible for creating and editing a Location Profile.
 * It is rendered inside a Material Dialog and uses a multi-tab workflow:
 *  - Location
 *  - Group
 *  - Configuration
 *
 * The component manages:
 *  - Reactive form initialization and validation
 *  - Tab navigation and section-level validation
 *  - Role-based access control
 *  - Country master data loading
 *  - Create / Update submission logic
 *  - Unsaved changes warning
 */
@Component({
  selector: 'app-location-profile-popup',
  templateUrl: './location-profile-popup.component.html',
  styleUrls: ['./location-profile-popup.component.scss'],
  imports: [
    ConfigurationComponent,
    FormsModule,
    GroupComponent,
    IonLabel,
    IonRow,
    IonSegment,
    IonSegmentButton,
    LocationFormComponent,
    LocationFormComponent,
    ModalFrameComponent,
  ],
})
export class LocationProfilePopupComponent implements OnInit {
  readonly data = inject<ProfileBundle>(MAT_DIALOG_DATA);
  readonly dialogRef =
    inject<MatDialogRef<LocationProfilePopupComponent>>(MatDialogRef);
  private readonly commonPopupUtils = inject(CommonPopupUtils);
  private readonly destroy = inject(DestroyRef);
  private readonly locationService = inject(LocationService);
  private readonly profileUtil = inject(LocationFormUtil);
  private readonly userService = inject(UserService);
  private readonly groupComponent = viewChild(GroupComponent);

  readonly AVAILABLE_TABS = TABS;
  readonly BUTTON_TEXT = BUTTON_TEXT;
  readonly CANCEL_MODAL = CANCEL_MODAL;
  readonly CONSTANTS = CONSTS;
  currentTab: string | SegmentValue = TABS.LOCATION;

  countryOptionList = signal<IOption[]>([]);

  currentLocation: any;
  currentUser!: UserAdmin;
  form!: FormGroup;
  fullCountryList!: Country[];
  initialFormData!: LocationProfile;
  nextTab: string | SegmentValue = '';

  ngOnInit(): void {
    this.form = this.profileUtil.initForm(this.data?.profile);
    this.initialFormData = structuredClone(this.form.getRawValue());
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        switchMap((user) => {
          this.currentUser = user;
          return this.getAllCountries();
        }),
      )
      .subscribe();

    this.locationService
      .getCurrentLocation$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((loc) => {
        this.currentLocation = loc;
        if (!this.form.get('locationDetails')?.get('country')?.value) {
          this.form
            .get('locationDetails')
            ?.get('country')
            ?.setValue(
              this.currentLocation.location.locationDetails.country.isoCode,
            );
        }
        if (!this.form.get('locationDetails')?.get('timeZone')?.value) {
          this.form
            .get('locationDetails')
            ?.get('timeZone')
            ?.setValue(this.currentLocation.location.locationDetails.timeZone);
        }
      });
  }

  getIsSectionValid(tab: SegmentValue): boolean {
    switch (tab) {
      case TABS.LOCATION:
        return (
          (this.form?.get('locationDetails')?.valid &&
            this.form?.get('locationDetails')?.dirty) ||
          false
        );
      case TABS.GROUP:
        return (
          (this.form?.get('locationGroups')?.get('assignedGroups')?.valid &&
            this.form?.get('locationGroups')?.get('assignedGroups')?.dirty) ||
          false
        );
      case TABS.CONFIGURATION:
        return (
          (this.form?.get('configurations')?.valid &&
            this.form?.get('configurations')?.dirty) ||
          false
        );
      default:
        return false;
    }
  }

  isEntireFormValid(): boolean {
    return this.form.valid;
  }

  leftButtonClick(): void {
    switch (this.currentTab) {
      case TABS.LOCATION:
        this.form
          .get('locationDetails')
          ?.patchValue(this.initialFormData.locationDetails);
        this.form.get('locationDetails')?.markAsPristine();
        this.form.get('locationDetails')?.markAsUntouched();
        break;
      case TABS.GROUP:
        this.groupComponent()?.resetToInitialValues();
        this.form.get('locationGroups')?.markAsPristine();
        this.form.get('locationGroups')?.markAsUntouched();
        break;
      case TABS.CONFIGURATION:
        this.form
          .get('configurations')
          ?.patchValue(this.initialFormData.configurations);
        this.form.get('configurations')?.markAsPristine();
        this.form.get('configurations')?.markAsUntouched();
        break;
    }
  }

  onClose(): void {
    if (this.form.dirty) {
      this.openWarningModal();
    } else {
      this.dialogRef.close();
    }
  }

  onTabSelected($event: string): void {
    this.currentTab = $event;
  }

  rightButtonClick(): void {
    if (this.data.edit || this.currentTab === TABS.CONFIGURATION) {
      this.onSubmit();
    } else {
      this.onNext();
    }
  }

  get configForm(): any {
    return this.form.get('configurations') as FormGroup;
  }

  get getCurrUnit(): any {
    return (
      this.fullCountryList?.find(
        (val) =>
          val.isoCode ===
          this.form.get('locationDetails')?.get('country')?.value,
      )?.unit ?? 'M'
    );
  }

  get getLeftButton(): any {
    return {
      text: BUTTON_TEXT.CANCEL,
      imageSrc: '',
      type: BUTTON_TYPES.CANCEL_BUTTON,
      disable: false,
    };
  }

  get getRightButton(): any {
    return this.data.edit || this.currentTab === TABS.CONFIGURATION
      ? {
          text: BUTTON_TEXT.SAVE,
          imageSrc: '',
          type: BUTTON_TYPES.TEXT_BUTTON,
          disable:
            !this.isEntireFormValid() ||
            (!this.isEntireFormValid() &&
              !this.getIsSectionValid(this.currentTab)),
        }
      : {
          text: BUTTON_TEXT.NEXT,
          imageSrc: '',
          type: BUTTON_TYPES.TEXT_BUTTON,
          disable: !this.getIsSectionValid(this.currentTab),
        };
  }

  get groupForm(): any {
    return this.form.get('locationGroups') as FormGroup;
  }

  get locationForm(): any {
    return this.form.get('locationDetails') as FormGroup;
  }

  private getAllCountries(): Observable<any> {
    return this.locationService.getAllCountries().pipe(
      takeUntilDestroyed(this.destroy),
      map((data) => {
        if (data) {
          const returnData = data.response.country;
          returnData.sort((a, b) =>
            a.isoCode.toLowerCase().localeCompare(b.isoCode.toLowerCase()),
          );
          this.countryOptionList.set(
            returnData.map((countries: Country) => {
              return {
                label: countries.isoCode,
                value: countries.isoCode,
              };
            }),
          );
          this.fullCountryList = data.response.country;
        }
      }),
    );
  }

  private getSubmitForm(): any {
    const rawForm: LocationProfile = this.form.getRawValue();
    const fullCountry = this.fullCountryList.find(
      (val) =>
        val.isoCode === this.form.get('locationDetails')?.get('country')?.value,
    ) as Country;

    const locationGroupsdata: LocationGroup[] = (
      this.form.get('locationGroups')?.get('assignedGroups')?.getRawValue() ??
      []
    )
      .map((item: { data?: LocationGroup }) => item?.data)
      .filter(
        (group: LocationGroup | undefined): group is LocationGroup => !!group,
      );

    return {
      locationDetails: {
        ...rawForm.locationDetails,
        country: fullCountry,
      },

      locationGroups: locationGroupsdata,
      configurations: {
        ...rawForm.configurations,
        gslConfigurations: {
          ...rawForm.configurations.gslConfigurations,
          revenueRecoveryDetails: {
            revRecoveryPackage: {
              ...rawForm.configurations.gslConfigurations.revenueRecoveryDetails
                .revRecoveryPackage,
              origSlic: rawForm.locationDetails.slic as string,
              origCountry: this.form.get('locationDetails')?.get('country')
                ?.value as string,
              locCode: rawForm.locationDetails.code,
            },
            revRecoveryPallet: {
              ...rawForm.configurations.gslConfigurations.revenueRecoveryDetails
                .revRecoveryPallet,
              origSlic: rawForm.locationDetails.slic as string,
              origCountry: this.form.get('locationDetails')?.get('country')
                ?.value as string,
              locCode: rawForm.locationDetails.code,
            },
          },
        },
      },
    };
  }

  private onNext(): void {
    if (this.currentTab === TABS.LOCATION) {
      this.onTabSelected(TABS.GROUP);
    } else if (this.currentTab === TABS.GROUP) {
      this.onTabSelected(TABS.CONFIGURATION);
    }
  }

  private onSubmit(): void {
    const obs$ = this.data.edit
      ? this.locationService.updateLocation(
          this.getSubmitForm(),
          this.form.get('locationDetails')?.get('code')?.value,
        )
      : this.locationService.addLocation(this.getSubmitForm());
    obs$.pipe(take(1)).subscribe((response) => {
      this.dialogRef.close(response);
    });
  }

  private openWarningModal(): void {
    this.commonPopupUtils
      .openWarningModal({
        header: CANCEL_MODAL.HEADER,
        body: CANCEL_MODAL.BODY,
        confirmButtonText: CANCEL_MODAL.CONFIRM_BUTTON,
        rejectButtonText: CANCEL_MODAL.REJECT_BUTTON,
      })
      .afterClosed()
      .subscribe((resp) => {
        if (resp.button === BUTTON_CLICK.ACCEPT) {
          this.dialogRef.close();
        }
      });
  }
}
