import { AsyncPipe } from '@angular/common';
import { Component, inject, input } from '@angular/core';
import type { FormGroup } from '@angular/forms';
import { ReactiveFormsModule } from '@angular/forms';
import { SpecialCharacters } from '@enums/special-characters.enum';
import { IonCol, IonRow } from '@ionic/angular/standalone';
import { LocationService } from '@services/admin/location/location.service';
import { FormSelectComponent } from '@shared/form/form-select/form-select.component';
import { DropdownPosition } from '@shared/form/form-select/form-select.constants';
import type { IOption } from '@shared/form/form-select/form-select.model';
import { FormTextFieldComponent } from '@shared/form/form-text-field/form-text-field.component';
import { CommonUtils } from '@utils/common/common.utils';
import type { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { CONSTS } from './location-form.constants';

@Component({
  selector: 'app-location-form',
  templateUrl: './location-form.component.html',
  styleUrls: ['./location-form.component.scss'],
  imports: [
    AsyncPipe,
    FormSelectComponent,
    FormTextFieldComponent,
    IonCol,
    IonRow,
    ReactiveFormsModule,
  ],
})
export class LocationFormComponent {
  readonly commonUtils = inject(CommonUtils);
  private readonly locationService = inject(LocationService);

  readonly countryList = input.required<IOption[]>();
  readonly form = input.required<FormGroup>();

  readonly CONSTANTS = CONSTS;
  readonly DROPDOWN_POSITION = DropdownPosition.TOP;
  readonly REGEX = SpecialCharacters;

  readonly timezoneOptionList$: Observable<IOption[]> = this.locationService
    .getAllTimezones()
    .pipe(
      take(1),
      map((data) =>
        data.response.map(
          (timezone: { itemLabel: string; itemValue: string }) => ({
            label: timezone.itemLabel,
            value: timezone.itemValue,
          }),
        ),
      ),
    );
}
