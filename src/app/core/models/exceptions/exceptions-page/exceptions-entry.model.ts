import { IOption } from 'src/app/components/shared/form/components/form-select/form-select.component';
import { InterceptError } from '../../common/api.common.model';
import { PrintLabel } from './exceptions-summary.model';

export interface GetExceptionEventTypes {
  code: number;
  status: string;
  response: {
    eventTypes: { eventType: string }[];
  };
}

export interface GetExceptionReasons {
  code: number;
  status: string;
  response: {
    reasons: { reason: string }[];
  };
}

export interface GetExceptionResolutions {
  code: number;
  status: string;
  response: {
    resolutions: { resolution: string }[];
  };
}

export interface GetExceptionStatuses {
  code: number;
  status: string;
  response: {
    statuses: { status: string }[];
  };
}

export interface AddToBatchRequest {
  exceptions: AddToBatchRequestBody;
}

export interface AddToBatchRequestBody {
  eventType: string;
  reason: string;
  status: string;
  resolution: string;
  shipperNumber: string;
  trackingNumber: string;
  remarks: string;
  currentAddTrackno: string;
  currentShipperNumber: string;
  recentTracknos: TrackingNumber[];
  selectedselectedServiceLevel: string;
}

export interface AddToBatchResponse {
  code: number;
  error?: { code: number; errors?: InterceptError[]; message: string };
  status: string;
  response: AddToBatchResponseBody;
}

export interface AddToBatchResponseBody {
  //Dropdown reasons
  eventType: string;
  reason: string;
  status: string;
  resolution: string;
  //Routing fields
  showFutureDate: boolean;
  showAddressCorrScreen: boolean;
  showRTSAddInfoScreen: boolean;
  //Disable fields
  showDisabledEventDropDown: boolean;
  showDisabledReasonDropDown: boolean;
  showDisabledResolutionDropDown: boolean;
  showDisabledStatusDropDown: boolean;
  disableAddToBatch: boolean;
  //Current tracking number fields
  currentAddTrackno: string;
  currentShipperNumber: string;
  recentTracknos: TrackingNumber[];
  //Additional Info
  selectedServiceLevel: string;
  sameTrackingNoEnable: boolean;
  selectedFutureDate: string;
  originalCustomer: Address;
  newCustomer: Address;
  //For niche case where user can't add address correction if DDO type
  ddo: boolean;
}

export interface TrackingNumber {
  originalTrackno: string;
  originalShipper: string;
  originalTracknoIs1Z: boolean;
  rtsTracknoIs1Z?: boolean;
  rtsTrackno?: string;
  rtsTracknoShipper?: string;
  selectedOriginalServiceLevel?: IOption;
  selectedRTSServiceLevel?: IOption;
  isPtnNumber?: boolean;
  rtsTrackingNumber?: string;
  rtsShipperId?: string;
  trackingNo?: string;
  //For Summary Screen Add this here for print button
  labelData?: PrintLabel;
}

export interface Address {
  address: {
    customerName: string;
    streetName: string;
    //state
    polDivOne: string | null | undefined;
    //city
    polDivTwo: string;
    //town
    polDivThree: string | null | undefined;
    postalCode: string;
    country: {
      isoCode: string;
      polDivOne: string;
      polDivTwo: string;
      polDivThree: string;
      postalPattern: string;
      defaultCurrency: string;
      isoNumCode: string;
      postalCode: string;
    };
  };
  //Unused but comes from BE so need to include
  location?: {
    osusValidation: boolean;
    slic: string;
    hubSlic: string;
    mnemonic: string;
    adlActive: boolean;
    interceptsActive: boolean;
    onRoadEnabled: boolean;
    gioEnabled: boolean;
    centerSlicEnabled: boolean;
    driverReleaseEnabled: boolean;
    onCallPickupProvideReceipt: boolean;
    trimbleDispatchPlanning: boolean;
    safePlacePhoto: boolean;
    byodEnabled: boolean;
    hazmatEnabled: boolean;
    sendBuildingScansTime: string;
    monLeave: string;
    tuesLeave: string;
    wedLeave: string;
    thursLeave: string;
    friLeave: string;
    deviceLogLevel: string;
    dataRetentionDays: string;
    index: number;
    searchIndex: number;
    deletedVehicles: unknown[];
    groups: unknown[];
    latitude: string;
    longitude: string;
    locSetup: string;
    optimizationEnabled: boolean;
    routeDeliveryOrder: boolean;
    optimizedDeliveryOrder: boolean;
    itineraryReordering: boolean;
    followMyDelivery: boolean;
    forecastSmartScan: boolean;
    edwEnabledForEDW: boolean;
    gtsTimeCardEnabled: boolean;
    locationFeed: boolean;
    additionalTimeCardFeed: boolean;
    aaaPickupAddress: boolean;
    address_id: number;
    isocode: string;
    intercepts: boolean;
    distanceUnits: string;
    aaapickupAddr: boolean;
    edwEnabled: false;
  };
}

export interface FormTrackingNumber {
  trackingNumber: string;
  shipperId: string;
  errors: InputErrors;
  additionalInfo: AdditionalInfo;
}

export interface InputErrors {
  existsError?: boolean;
  invalidError?: boolean;
  invalidShipperNumber?: boolean;
  missingShipperId?: boolean;
  fullBatch?: boolean;
  intercept?: boolean;
  enterpriseDenied?: boolean;
}

export interface AdditionalInfo {
  rtsTrackingNumber?: string;
  shipperId?: string;
  selectedServiceLevel?: string;
  isPtnNumber?: boolean;
  isRTSNumber?: boolean;
  ddo?: boolean;
}

export interface ValidateSubmitRequestBody {
  eventType: string;
  reason: string;
  status?: string;
  resolution?: string;
}

export interface ValidateSubmitResponse {
  response: ValidateSubmitResponseBody;
}

export interface ValidateSubmitResponseBody {
  showFutureDate: boolean;
  showAddressCorrScreen: boolean;
  showRTSAddInfoScreen: boolean;
}
