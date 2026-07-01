export interface NewUser {
  userID: string;
  language: string | null;
  email: string;
  lastName: string;
  firstName: string;
  userRole: string | null;
  locationGroup: string | null;
  location: string | null;
  popupTitle?: string;
  activeUser?: string;
  mode?: string;
}
