import { AbstractControl } from '@angular/forms';

export const commaSeperateTrackingNumber = (
  control: AbstractControl,
): { [key: string]: unknown } | null => {
  if (!control?.value) {
    return null;
  }

  return validatingTrackingNumber(control.value)
    ? { invalidTrackingNumber: { value: control.value } }
    : null;
};

export const validatingTrackingNumber = (value: string) => {
  const trackingNumbers = value.split(',');
  const forbidden = trackingNumbers.some(
    (trackingNumber: string) => trackingNumber.length > 18,
  );
  return forbidden;
};

export const isAnyInvalidTrackingNumber = (value: string) => {
  const trackingNumbers = value?.split(',');
  const forbidden = trackingNumbers.some(
    (trackingNumber: string) => trackingNumber.length < 18,
  );
  return forbidden;
};
