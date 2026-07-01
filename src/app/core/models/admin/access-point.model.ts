import { FormControl } from '@angular/forms';
import { Items } from '../common/items.model';

export type TableAvailability = {
  day: string;
  value: boolean;
};

export interface AccessPointIDO {
  loop: string;
  ADLs: ADLDetails[];
}

export interface ADLDetails {
  id: number;
  uapPublicId: string;
  hoursOfOperation: string;
  city: string;
  phoneNumber: string;
  uapStatus: string;
}

export interface TableAccessPointIDO {
  index: number;
  loop: string;
  displayLoop: boolean;
  id: string | null;
  name: string;
  uapPublicId: string;
  hoursOfOperation?: TableAvailability[];
  city: string;
  phoneNumber: string;
  uapStatus: string;
}

export interface AccessPointIDOColumn {
  itemId: string;
  ids: Items[];
  checkAllIds: boolean;
  searchResults: Items[];
  formControl: FormControl;
  isHidden?: boolean;
  displayedTitle?: string;
}

export interface AdlSummaryIDO {
  firstCardData: AdlFirstCardData;
  secondCardData: AdlSecondCardData;
  thirdCardData: boolean[];
}

export interface AdlFirstCardData {
  accessPointName: string;
  uapPublicId: string;
  phoneNumber: string;
  streetName: string;
  city: string;
  province: string;
  postalCode: string;
  country: string;
  latLong: string;
  proximityRadius: string;
}

export interface StartEnd {
  start: string;
  end: string;
}

export interface AdlSecondCardData {
  availableDays: AvailableDay[][];
  closeDays: StartEnd[];
}

export interface AvailableDay {
  status: string;
  times: StartEnd;
  effectiveDate: string;
}
