import { FormGroup } from '@angular/forms';

export interface AddDeviceAdmin {
  editMode: boolean;
  currLocation: string;
  editData?: DeviceAdmin;
  form?: FormGroup;
  initialForm?: FormGroup;
}

export interface DeleteDeviceAdmin {
  id: number;
  driverId: string;
  emailId: string;
  modelNo: string;
}

export interface DeviceAdmin {
  employeeId: string;
  email: string;
  lastName: string;
  firstName: string;
  lastLoggedIn: string;
  insertTime: string;
  addedBy: string;
  enabled: boolean;
  id: number;
}

export interface GetAllDevices {
  response: {
    devices: DeviceAdmin[];
  };
}

export interface DeviceAdminBody {
  id: number | string;
  locationCode: string;
  routeId: string;
  driverId: string;
  serialNumber: string;
  email: string;
  addedBy: string;
  build: string;
}

export interface AddDeviceReturn {
  data: DeviceAdmin;
  callApi: boolean;
}

export interface GetDeviceByIdResponse {
  response: DeviceAdmin;
}
