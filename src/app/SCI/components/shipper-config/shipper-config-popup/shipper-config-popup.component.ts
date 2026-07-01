import type { OnInit } from '@angular/core';
import { Component, DestroyRef, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import { FormBuilder, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonButton, IonCard, IonCol, IonRow } from '@ionic/angular/standalone';
import type { UserAdmin } from '@models/admin/user-admin.model';
import type { ShipperConfigBundle } from '@models/sci/shipper-config.model';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { ShipperConfigService } from '@services/sci/shipper-config/shipper-config.service';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import type { IOption } from '@shared/form/form-select/form-select.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { catchError, filter, map, of, switchMap, take } from 'rxjs';
import {
  DESTINATION_SORT_OPTIONS,
  SERVICE_LEVEL_OPTIONS,
} from '../../shared/add-edit-swap/add-edit-swap.constants';
import { FORM_CONSTANTS, POPUP_LABEL } from './shipper-config.constants';

@Component({
  selector: 'app-shipper-config-popup',
  templateUrl: './shipper-config-popup.component.html',
  styleUrl: './shipper-config-popup.component.scss',
  imports: [
    FormSelectComponent,
    FormsModule,
    FormTextFieldComponent,
    IonButton,
    IonCard,
    IonCol,
    IonRow,
    ReactiveFormsModule,
  ],
})
export class ShipperConfigPopupComponent implements OnInit {
  readonly data = inject<ShipperConfigBundle>(MAT_DIALOG_DATA);
  readonly dialogRef =
    inject<MatDialogRef<ShipperConfigPopupComponent>>(MatDialogRef);
  private readonly _fb = inject(FormBuilder);
  private readonly destroy = inject(DestroyRef);
  private readonly locationService = inject(LocationService);
  private readonly shipperConfigService = inject(ShipperConfigService);
  private readonly userService = inject(UserService);

  readonly CONSTANTS = { ...POPUP_LABEL, ...FORM_CONSTANTS };
  serviceLevelOptions = SERVICE_LEVEL_OPTIONS;
  sortOptions = DESTINATION_SORT_OPTIONS;

  currentUser!: UserAdmin;
  shipperConfigForm!: FormGroup;
  timezoneOptionList!: IOption[];

  ngOnInit(): void {
    this.setCurrentUser();
    this.initForm(this.data.config);
  }

  close(saved: boolean): void {
    this.dialogRef.close({ saved });
  }

  getAllTimezones(): void {
    this.locationService
      .getAllTimezones()
      .pipe(
        take(1),
        map((data) => {
          this.timezoneOptionList = data?.response.map(
            (timezone: { itemLabel: string; itemValue: string }) => {
              return {
                label: timezone.itemLabel,
                value: timezone.itemValue,
              };
            },
          );
        }),
        catchError(() => {
          return of(false);
        }),
      )
      .subscribe();
  }

  initForm(data?: any): void {
    this.getAllTimezones();
    this.shipperConfigForm = this._fb.group({
      id: data?.id ?? null,
      version: data?.version ?? null,
      code: data?.code ?? '',
      shipperId: data?.shipperId ?? null,
      origCountry: data?.origCountry ?? '',
      origSlic: data?.origSlic ?? '',
      destMnemonic: data?.destMnemonic ?? '',
      destCountry: data?.destCountry ?? '',
      destSlic: data?.destSlic ?? '',
      pkgLocRole: data?.pkgLocRole ?? '',
      disposition: data?.disposition ?? '',
      pkgCapacity: data?.pkgCapacity ?? '',
      belt: data?.belt ?? '',
      bay: data?.bay ?? '',
      scanUser: data?.scanUser ?? '',
      timeZoneID: data?.timeZoneID ?? null,
      origSort: data?.origSort ?? null,
      destSort: data?.destSort ?? null,
      srvLevel: data?.srvLevel ?? null,
      uldType: data?.uldType ?? '04',
    });
  }

  onSubmit(): void {
    this.shipperConfigService
      .addShipperConfig(this.currentUser?.loginId, this.shipperConfigForm.value)
      .subscribe((res) => {
        if (res && res.shipperId) {
          this.close(true);
        }
      });
  }

  setCurrentUser(): void {
    this.userService
      .getCurrentUser$()
      .pipe(
        takeUntilDestroyed(this.destroy),
        filter((user) => !!user),
        switchMap((user) => {
          this.currentUser = user;
          return of(null);
        }),
      )
      .subscribe();
  }
}
