import { Component, DestroyRef, inject, input, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type { FormGroup } from '@angular/forms';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { UserAdmin } from '@models/admin/user-admin.model';
import { UserService } from '@services/admin/user/user.service';
import { FormCheckboxComponent } from '@shared/form/form-checkbox/form-checkbox.component';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { CommonUtils } from '@utils/common/common.utils';
import { LocationPermissionUtils } from '@utils/permissions/location-permissions/location-permissions.utils';
import {
  CONSTS,
  CUSTOMER_SCAN_TYPE_OPTIONS,
  CUSTOMER_TYPE_OPTIONS,
  CUSTOMER_VALIDATION_TYPE_OPTIONS,
} from './top-section.constants';

@Component({
  selector: 'app-top-section',
  templateUrl: './top-section.component.html',
  styleUrl: './top-section.component.scss',
  imports: [
    FormCheckboxComponent,
    FormSelectComponent,
    FormsModule,
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ReactiveFormsModule,
  ],
})
export class TopSectionComponent implements OnInit {
  readonly form = input.required<FormGroup>();

  readonly userService = inject(UserService);
  private readonly destroy = inject(DestroyRef);
  private readonly locPermisisons = inject(LocationPermissionUtils);
  readonly commonUtils = inject(CommonUtils);

  currUser!: UserAdmin;

  readonly CONSTANTS = CONSTS;
  readonly CUSTOMER_SCAN_TYPES = CUSTOMER_SCAN_TYPE_OPTIONS;
  readonly CUSTOMER_TYPES = CUSTOMER_TYPE_OPTIONS;
  readonly CUSTOMER_VALIDATION_TYPES = CUSTOMER_VALIDATION_TYPE_OPTIONS;
  readonly SPECIAL_CHARS = SpecialCharacters;

  ngOnInit(): void {
    this.userService
      .getCurrentUser$()
      .pipe(takeUntilDestroyed(this.destroy))
      .subscribe((val) => {
        this.currUser = val;
      });
  }

  get canSeeThresholds() {
    return this.locPermisisons.canEditThresholdProperties(
      this.currUser.roleName,
    );
  }
}
