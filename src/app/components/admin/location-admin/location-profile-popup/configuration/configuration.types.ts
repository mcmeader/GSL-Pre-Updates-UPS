import { LocationProfileDetails } from 'src/app/core/models/admin';

type ExcludeLocationProfileField =
  | 'id'
  | 'locationCode'
  | 'locationName'
  | 'pkgSlic'
  | 'hubSlic'
  | 'mnemonic'
  | 'latitude'
  | 'longitude'
  | 'locationSetup'
  | 'apiKey';
export type ConfigPropertiesTypes = Omit<
  LocationProfileDetails,
  ExcludeLocationProfileField
> & { onRoadPickupEnabled?: boolean };
