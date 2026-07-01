import { FormControl } from '@angular/forms';
import { OnDemandPickupResponse } from 'src/app/core/models/operations/operations-on-demand-pickup.model';

export interface OnDemandPickupData {
  data: OnDemandPickupResponse;
  status: string;
  IDOsuggestion: string;
  packageType: string;
  countryCode: string;
  locationGroup: string;
  locationCode: string;
}

export interface SchedulingForm {
  readyTime: FormControl<string>;
  commitTime: FormControl<string>;
  closingTime: FormControl<string>;
}

export interface CurrentPickupForm {
  customerName: FormControl<string>;
  contactName: FormControl<string>;
  contact: FormControl<string>;
  streetAddress: FormControl<string>;
  prefix: FormControl<string>;
  streetName: FormControl<string>;
  suffix: FormControl<string>;
  streetType: FormControl<string>;
  suite: FormControl<string>;
  floor: FormControl<string>;
  cityTown: FormControl<string>;
  province: FormControl<string>;
  postalCode: FormControl<string>;
  latitude: FormControl<string>;
  longitude: FormControl<string>;
}

export interface NotesForm {
  sscDescription: FormControl<string>;
  additionalInformation: FormControl<string>;
  driverReply: FormControl<string>;
}
