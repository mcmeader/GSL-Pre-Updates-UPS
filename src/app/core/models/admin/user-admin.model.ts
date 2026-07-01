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
  //needs to be a string due to profile modal needing to change it to text to show icon
  enabled: boolean | string;
  handheldSupervisor: boolean | string;
  //1 Character
  userType: string;
  defaultLanguage: Language | string;
  roleName: UserRoles;
  locationGroupCode: string;
  locationGroupId: number;
  locationGroupName: string;
  locationCode: string;
  locationId: number;
  locationName: string;
  sciIndicator: number;
  lastLoggedIn: string | null;
}

export interface GetAllUsers {
  code: number;
  status: string;
  response: {
    users: UserAdmin[];
  };
}

export interface GetUser {
  code: number;
  status: string;
  response: {
    user: UserAdmin;
  };
}

export interface AddUserRequest {
  loginId: string;
  familyName: string;
  givenName: string;
  email: string;
  enabled: number;
  locationId: number;
  locationGroupId: number;
  roleName: string;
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
    roles: Role[];
  };
}

export interface Role {
  id: number;
  version: number;
  roleName: string;
  rolePriority: string;
}
