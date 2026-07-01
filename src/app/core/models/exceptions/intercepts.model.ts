import { FormControl } from '@angular/forms';
import { Dropdown_Type } from 'src/app/components/exceptions/intercepts/table-intercept-dropdown/table-intercept-dropdown.constants';
import { Items } from '../common/items.model';

export interface InterceptIDO {
  trackingNumberId: string;
  typeId: Dropdown_Type;
  dateId: string;
  timeId: string;
  routeId: string | null;
  statusId: string;
  primaryColor?: boolean;
}

export interface InterceptIDOColumn {
  itemId: string;
  checkAllIds: boolean;
  searchResults: Items[];
  formControl: FormControl;
}

export interface FilterTypes {
  trackingNumber: string;
  type: Dropdown_Type[];
  reason: string[];
  time: string;
  route: string;
  status: string[];
  fromDate: string;
  toDate: string;
}

export interface GetInterceptSummary {
  code: string;
  status: string;
  response: {
    interceptsummary: InterceptSummary[];
  };
}

export interface InterceptSummary {
  trackingNumber: string;
  type: string; // response type
  reason: string;
  date: string;
  time: string;
  route: string; // work yet to be completed, Lakshmi said stories are created but need input from Farrakh
  status: string;
  instructions?: string;
  futureDate?: string;

  // needed by the component table
  primaryColor?: boolean;
  displayedData?: string;
  rowExpanded?: boolean;
  details?: InterceptSummary;

  // DCR, UPR, DCO
  consigneeAddress?: {
    uapname?: string;
    companyName?: string;
    contactName?: string;
    contactTelephone?: string;
    address?: string;
  };
  redirectAddress?: {
    uapname?: string;
    companyName?: string;
    contactName?: string;
    contactTelephone?: string;
    address?: string;
  };

  // CDI values
  accessPoint1?: {
    name?: string;
    contactTelephone?: string;
    address?: string;
  };
  accessPoint2?: {
    name?: string;
    contactTelephone?: string;
    address?: string;
  };
  leaveAt?: {
    leaveAt?: string;
    authorizeShipmentRelease?: string;
    electronicDeliveryNotice?: string;
  };
  leaveWithNeighbor?: {
    consignee?: string;
    address?: string;
  };

  // PDI values
  pdidetails?: {
    cod?: string;
    icod?: string;
    adultSignature?: string;
    ddo?: string;
    icodpackage?: string;
    icodabsolvedPaid?: string;
    icodpaid?: string;
    amountDue?: string;
  };
}
