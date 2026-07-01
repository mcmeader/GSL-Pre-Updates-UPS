import { FormControl } from '@angular/forms';
import {
  Days,
  ScheduledPickupResponse,
} from 'src/app/core/models/operations/operations-scheduled-pickup.model';

export interface ScheduledPickupInputData {
  data: ScheduledPickupResponse;
  orderNumber: string;
  routes: string[];
  id: number;
  status: string;
  IDOsuggestion: string;
  packageType: string;
  countryCode: string;
  isIdoEnabled: boolean;
}

export interface ScheduledPickupForm {
  ondemandPickUp: FormControl<boolean>;
  daysAssigned: FormControl<Days>;
  pickupRequestNumber: FormControl<string>;
  pickupPoint: FormControl<string>;
  route: FormControl<string>;
  startDate: FormControl<Date | null>;
  endDate: FormControl<Date | null>;
  readyTime: FormControl<string>;
  commitTime: FormControl<string>;
  closingTime: FormControl<string>;
  interruptDate: FormControl<Date | null>;
  restartDate: FormControl<Date | null>;
  shipperNumber: FormControl<string>;
  customerName: FormControl<string>;
  contactName: FormControl<string>;
  contactNumber: FormControl<string>;
  streetAddress: FormControl<string>;
  prefix: FormControl<string>;
  streetName: FormControl<string>;
  suffix: FormControl<string>;
  suite: FormControl<string>;
  floor: FormControl<string>;
  city: FormControl<string>;
  province: FormControl<string>;
  postalCode: FormControl<string>;
  latitude: FormControl<string>;
  longitude: FormControl<string>;
  sscDescription: FormControl<string>;
  additionalInfo: FormControl<string>;
}
