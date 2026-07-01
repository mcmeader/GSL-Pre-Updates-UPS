import { FormControl, FormGroup } from '@angular/forms';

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
  driverId: string;
  email: string;
  lastName: string;
  firstName: string;
  lastLoggedIn: string;
  insertTime: string;
  addedBy: string;
  os: string;
  buildVersion: string;
  model: string;
  enabled: boolean;
  id: number;
  locationCode: string;
}

export interface AddDeviceForm {
  id: FormControl<number>;
  employeeId: FormControl<string>;
  driverId: FormControl<string>;
  email: FormControl<string>;
  lastLoggedIn: FormControl<string>;
  insertTime: FormControl<string>;
  addedBy: FormControl<string>;
  enabled: FormControl<boolean>;
  os: FormControl<string>;
  buildVersion: FormControl<string>;
  model: FormControl<string>;
  locationCode: FormControl<string>;
  firstName: FormControl<string>;
  lastName: FormControl<string>;
}

export interface GetAllDevices {
  response: {
    devices: DeviceAdmin[];
  };
}

export interface AddDeviceReturn {
  data: DeviceAdmin;
  callApi: boolean;
}

export interface GetDeviceByIdResponse {
  response: DeviceAdmin;
}
