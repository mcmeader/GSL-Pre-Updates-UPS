import { Dictionary } from 'src/app/core/models/common/generic.type.model';
import { Days } from 'src/app/core/models/operations/operations-scheduled-pickup.model';

export const MOCK_ON_DEMAND_PICKUP_REQUEST_DATA = {
  closingtime: '13:03',
  comments: null,
  commitTime: '13:00',
  contactName: 'Manager',
  customerName: 'TUNDRA USER',
  floor: null,
  latitude: null,
  longitude: null,
  onDemand: true,
  orderType: '',
  phoneNumber: 1234567891,
  pickupPoint: 'Garage',
  politicalDivision1: 'PE',
  politicalDivision2: 'PE',
  postalCode: 'C1B2C2',
  readyTime: '13:00',
  room: null,
  shippingNumber: '063X69',
  sscCodes: null,
  startDate: '2024-01-16',
  streetName: 'WREN DR',
  streetNumber: '',
  streetPrefix: null,
  streetSuffix: null,
  streetType: '',
};

export type AddScheduledPickupData = Dictionary<string> & {
  daysAssigned: Days;
};
