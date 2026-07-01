export enum BANNER_MESSAGE_TYPE {
  SUCCESS,
  CAUTION,
  FAIL,
  FAIL_400,
}

export enum BANNER_TYPE {
  //SUCCESS
  DOWNLOAD_SUCCESSFUL,
  API_SUCCESS,

  //CAUTION
  NO_DATA_AVAILABLE,
  INTERCEPT_DATA_UNAVAILABLE,
  RESULTS_FROM_UPLOAD,

  //COMMON ERRORS
  API_UNAUTHORIZED,
  API_ERROR,
  API_400_ERROR,
  API_FORBIDDEN,
  API_NOT_FOUND,
  DOWNLOAD_UNSUCCESSFUL,
  TABLE_DATA_ERROR,
  COUNTRY_ERROR,
  TIMEZONE_ERROR,
  SORT_CODES_ERROR,
  NO_LOCATIONS,
  INTERCEPT_ERROR,

  //CURRENT USER ERRORS
  GET_CURRENT_USER_ERROR,
  EMPLOYEE_ID_LOGIN_ERROR,
  ROLES_UNSUCCESSFUL,
  CURRENT_USER_LINKED_SITES_ERROR,
  CURRENT_USER_LOCATION_GROUP_ERROR,
  LOCATION_PROFILE_ERROR,
  GROUP_LINKED_SITES_ERROR,
  LOCATION_GROUPS_ERROR,
  SHIPPER_CONFIG_ERROR,

  //INTERCEPTS
  INTERCEPT_SUCCESSFULLY_CANCELLED,
  INTERCEPT_INVALID_TRACKING_NUMBER,

  //OPERATIONS
  CLEAR_SEC_SCREENING,
  COMM_VERIF,
  NETWORK_ERROR,
  INVALID_ULD,
}

const SUCCESS_BANNERS = {
  [BANNER_TYPE.DOWNLOAD_SUCCESSFUL]: {
    type: BANNER_MESSAGE_TYPE.SUCCESS,
    text: $localize`File Successfully Downloaded`,
  },
  [BANNER_TYPE.API_SUCCESS]: {
    type: BANNER_MESSAGE_TYPE.SUCCESS,
    text: $localize`Operation Successful`,
  },
};

const CAUTION_ERRORS = {
  [BANNER_TYPE.NO_DATA_AVAILABLE]: {
    type: BANNER_MESSAGE_TYPE.CAUTION,
    text: $localize`No Data Available`,
  },
  [BANNER_TYPE.INTERCEPT_DATA_UNAVAILABLE]: {
    type: BANNER_MESSAGE_TYPE.CAUTION,
    text: $localize`No Intercepts Data Available`,
  },
  [BANNER_TYPE.RESULTS_FROM_UPLOAD]: {
    type: BANNER_MESSAGE_TYPE.CAUTION,
    text: $localize`Results from Upload`,
  },
};

const COMMON_ERRORS = {
  [BANNER_TYPE.DOWNLOAD_UNSUCCESSFUL]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Download Unsuccessful`,
  },
  [BANNER_TYPE.API_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Operation Unsuccessful`,
  },
  [BANNER_TYPE.API_400_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL_400,
    text: $localize`Error - %s`,
  },
  [BANNER_TYPE.API_UNAUTHORIZED]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Not Authorized`,
  },
  [BANNER_TYPE.API_FORBIDDEN]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Forbidden`,
  },
  [BANNER_TYPE.API_NOT_FOUND]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - API Not Found`,
  },
  [BANNER_TYPE.TABLE_DATA_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not get table data`,
  },
  [BANNER_TYPE.COUNTRY_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Cannot not get available countries`,
  },
  [BANNER_TYPE.TIMEZONE_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not get available timezones`,
  },
  [BANNER_TYPE.SORT_CODES_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Failed to get Sort Codes`,
  },
  [BANNER_TYPE.NO_LOCATIONS]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - No locations associated with chosen group!`,
  },
  [BANNER_TYPE.INTERCEPT_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL_400,
    text: $localize`Package Intercept(s): %s!  Please Contact Your Supervisor!`,
  },
};

const CURRENT_USER_ERRORS = {
  [BANNER_TYPE.GET_CURRENT_USER_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not get your user profile`,
  },
  [BANNER_TYPE.EMPLOYEE_ID_LOGIN_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Please log in using Employee ID option`,
  },
  [BANNER_TYPE.CURRENT_USER_LINKED_SITES_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not retrieve your list of available locations`,
  },
  [BANNER_TYPE.CURRENT_USER_LOCATION_GROUP_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not retrieve your list of available location groups`,
  },
  [BANNER_TYPE.ROLES_UNSUCCESSFUL]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Cannot get roles available for this user`,
  },
  [BANNER_TYPE.LOCATION_PROFILE_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not get profile information for selected location`,
  },
  [BANNER_TYPE.GROUP_LINKED_SITES_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not get linked sites for location`,
  },
  [BANNER_TYPE.LOCATION_GROUPS_ERROR]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Could not get list of available location groups`,
  },
};

const INTERCEPT_BANNERS = {
  [BANNER_TYPE.INTERCEPT_SUCCESSFULLY_CANCELLED]: {
    type: BANNER_MESSAGE_TYPE.SUCCESS,
    text: $localize`Intercept Successfully Cancelled`,
  },
  [BANNER_TYPE.INTERCEPT_INVALID_TRACKING_NUMBER]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Invalid Tracking Number`,
  },
};

const OPERATIONS_BANNERS = {
  [BANNER_TYPE.CLEAR_SEC_SCREENING]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Failed to get list of Screening Methods`,
  },
  [BANNER_TYPE.COMM_VERIF]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Failed to get list of Commodity Verification Methods`,
  },
  [BANNER_TYPE.INVALID_ULD]: {
    type: BANNER_MESSAGE_TYPE.FAIL,
    text: $localize`Error - Invalid Equipment Number`,
  },
};

export const BANNER: {
  [val: number]: { type: BANNER_MESSAGE_TYPE; text: string };
} = {
  ...SUCCESS_BANNERS,
  ...COMMON_ERRORS,
  ...CAUTION_ERRORS,
  ...CURRENT_USER_ERRORS,
  ...INTERCEPT_BANNERS,
  ...OPERATIONS_BANNERS,
};

export const FILE_UPLOAD_RESPONSE = {
  DEVICE_NAME: $localize`Device Name`,
  NUMBER_OF_ROWS: $localize`Number of rows in uploaded file`,
  ACCEPTED: $localize`Accepted`,
  REJECTED: $localize`Rejected`,
  NON_PROCESSED: $localize`Not Processed`,
  REJECTED_ROWS: $localize`Errors:`,
};
