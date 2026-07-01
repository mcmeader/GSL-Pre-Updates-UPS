export const CONST = {
  HEADER: $localize`Package Intercept`,
  LOCAL_INTERCEPT_HEADER: $localize`Local Intercept`,
  CONFIRM_BUTTON: $localize`Yes`,
  REJECT_BUTTON: $localize`No`,
  PACKAGE_INTERCEPT: $localize`Package Intercept`,
  LOCAL_INTERCEPT: $localize`Local Intercept`,
  GIVE_SUPERVISOR: $localize`Give to Supervisor!`,
  CONFIRM_MESSAGE: $localize`Are you sure you want to proceed?`,
};

export type ModalDataType = {
  trackingNumber: string;
  isLocalIntercept: boolean;
};
