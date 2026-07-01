export interface GetAllRoutes {
  response: {
    routes: RouteAdmin[];
  };
}

export interface DeleteRouteResponse {
  code?: number;
  status?: string;
  message?: string;
  errors?: [
    {
      code: number;
      field: string;
      message: string;
    },
  ];
  deviceStatus?: string;
  response: {
    message?: string;
    routes?: RouteAdmin[];
  };
}

export interface RouteAdmin {
  id: number;
  vehicle: string;
  route_id: string;
  leavebldg_time: string;
  is_optimizeroute: string | boolean; //is actually a boolean 0 or 1
  startend_location: string;
  startend_address: string;
  startend_latitude: string;
  startend_longitude: string;
  break_exist: string | boolean; //is actually a boolean 0 or 1
  break_start: string;
  break_end: string;
  break_duration: string;
  waittime_del: string;
  waittime_pickup: string;
  //Extra
  pickUpsAssigned?: boolean;
  actions?: string;
  status?: string;
}

export const MOCK_ROUTE_ADMIN_CONSTS: RouteAdmin[] = [
  {
    id: 1981858418,
    vehicle: 'TestQAVehicle',
    route_id: 'KKK',
    leavebldg_time: '11:30',
    is_optimizeroute: '1',
    startend_location: 'LEHENGRABEN 22',
    startend_address: 'Facility 2',
    startend_latitude: '10.000',
    startend_longitude: '10.000',
    break_exist: '1',
    break_start: '1',
    break_end: '1',
    break_duration: '5',
    waittime_del: '4',
    waittime_pickup: '4',
  },
  {
    id: 1981858415,
    vehicle: 'abcdefgh',
    route_id: 'sxs',
    leavebldg_time: '10:45',
    is_optimizeroute: '0',
    startend_location: 'Facility',
    startend_address: 'test231',
    startend_latitude: '10.000',
    startend_longitude: '10.000',
    break_exist: '1',
    break_start: '1',
    break_end: '1',
    break_duration: '1',
    waittime_del: '4',
    waittime_pickup: '4',
  },
  {
    id: 1981858417,
    vehicle: 'updated vehicle',
    route_id: 'BGF',
    leavebldg_time: '11:30',
    is_optimizeroute: '1',
    startend_location: 'startEndLocation 2',
    startend_address: 'startEndAddress 2',
    startend_latitude: '10.000',
    startend_longitude: '10.000',
    break_exist: '0',
    break_start: '1',
    break_end: '1',
    break_duration: '1',
    waittime_del: '4',
    waittime_pickup: '4',
  },
];
