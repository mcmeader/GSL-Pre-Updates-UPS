export type Days = {
  sunday: boolean;
  monday: boolean;
  tuesday: boolean;
  wednesday: boolean;
  thursday: boolean;
  friday: boolean;
  saturday: boolean;
};

export interface ScheduledPickup {
  ondemandPickUp: boolean;
  daysAssigned: Days;
  pickupRequest?: string;
  pickupPoint: string;
  route: string;
  startDate: string;
  endDate: string;
  readyTime: string;
  commitTime: string;
  closingTime: string;
  interruptDate?: string;
  restartDate: string;
  customerInfo: {
    shipperNo: string;
    customerName: string;
    contactName: string;
    contactNumber: string;
    streetAddress: string;
    prefix?: string;
    streetName: string;
    suffix?: string;
    suite?: string;
    floor?: string;
    cityTown: string;
    province?: string;
    postalCode: string;
    latitude: string;
    longitude: string;
  };
  additionalInfo?: string;
  sscDescription?: string;
}

export interface ScheduledPickupResponse {
  response: {
    schedulePickup: ScheduledPickup;
  };
}
