import { UserRoles } from '../../enums/user-roles.enum';
import { Language } from '../languages.model';

export interface UserAdmin {
  id?: number;
  version?: number;
  loginId: string;
  employeeId?: string;
  familyName: string;
  givenName: string;
  email: string;
  //this SHOULD NOT exist, but needed due to a bug in the BE to update for ADD/UPDATE user
  enable?: boolean;
  //needs to be a string due to profile modal needing to change it to text to show icon
  enabled: boolean | string;
  location: string;
  locationGroup: string;
  //1 Character
  userType: string;
  //Language enum OR default language (current set at '00')
  defaultLanguage: Language | string;
  roleName: UserRoles;
  lastLoggedIn?: string | null;
}

export interface GetAllUsers {
  response: {
    users: UserAdmin[];
  };
}

export interface GetUser {
  status: string;
  code: number;
  response: {
    user: UserAdmin;
  };
}

export interface GetAllRolesResponse {
  code: number;
  status: string;
  message?: string;
  errors?: [
    {
      code: number;
      field: string;
      message: string;
    },
  ];
  response: {
    roles: Roles[];
  };
}

export interface Roles {
  id: number;
  version: number;
  roleName: string;
  rolePriority: string;
}
