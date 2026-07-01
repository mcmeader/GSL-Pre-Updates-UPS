import { LocationProfile } from 'src/app/core/models/admin/location-admin.model';

export interface GroupItem {
  index: number;
  id: unknown;
  selected: boolean;
  code: string;
  name: string;
}

export interface ProfileBundle {
  profile: LocationProfile;
  edit: boolean;
}
