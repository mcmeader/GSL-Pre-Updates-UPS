import {
  Component,
  DestroyRef,
  EventEmitter,
  inject,
  Input,
  OnInit,
  Output,
} from '@angular/core';
import { FormGroup } from '@angular/forms';
import { combineLatest, take } from 'rxjs';
import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { Country } from 'src/app/core/models/admin';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { COMMON_CONSTS } from '../../../shared/common-constants.constants';
import { BUTTON_ACTION } from '../../exceptions-form.constants';

@Component({
  selector: 'app-rts-form',
  templateUrl: './rts-form.component.html',
  styleUrls: ['./rts-form.component.scss'],
  standalone: false,
})
export class RtsFormComponent implements OnInit {
  @Input() form!: FormGroup;
  @Input() isNextButton = false;
  @Input() isAddressCorrection = false;
  @Output() buttonClick = new EventEmitter();

  readonly destroy = inject(DestroyRef);
  private locationService = inject(LocationService);

  readonly CONSTANTS = COMMON_CONSTS;
  readonly ButtonAction = BUTTON_ACTION;

  availableCountries!: Country[];
  selectableCountryList!: IOption[];

  ngOnInit(): void {
    combineLatest([
      this.locationService.getCurrentLocation$().pipe(take(1)),
      this.locationService.getAllCountries().pipe(take(1)),
    ])
      .pipe(take(1))
      .subscribe((value) => {
        if (!value) return;

        const countries = value[1]?.response?.country || [];
        countries.sort((a, b) => a.isoCode.localeCompare(b.isoCode));

        this.availableCountries = countries;
        this.selectableCountryList = Array.from(
          new Map(
            countries.map((country: Country) => {
              const isoCode = country.isoCode.toUpperCase();
              return [isoCode, { value: isoCode, label: isoCode }];
            }),
          ).values(),
        );
      });
  }

  clickButton(action: BUTTON_ACTION) {
    this.updateCountryWithFullValue(
      this.form?.get('originalCustomer') as FormGroup,
    );
    this.updateCountryWithFullValue(this.form?.get('newCustomer') as FormGroup);
    this.buttonClick.emit(action);
  }

  get originalCustomer() {
    return this.form?.get('originalCustomer') as FormGroup;
  }

  get newCustomer() {
    return this.form?.get('newCustomer') as FormGroup;
  }

  private updateCountryWithFullValue(form: FormGroup) {
    const selectedValue = form?.get('countryShortCode')?.value;
    const fullCountryValue = this.availableCountries?.find(
      (value) => value.isoCode.toUpperCase() === selectedValue,
    );
    form.get('country')?.setValue({
      ...fullCountryValue,
      isoCode: fullCountryValue?.isoCode.toUpperCase(),
    });
  }
}
