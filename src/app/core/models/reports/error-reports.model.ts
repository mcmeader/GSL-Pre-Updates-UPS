export interface LocationErrorReports {
  response: {
    errorReports: LocationError[];
  };
}

export interface LocationError {
  timestamp: string;
  location: string;
  errorMessage: string;
  deviceName: string;
  trackNo: string;
  sealNum: string;
  uldNum: string;
  loadId: string;
  mvmtNum: string;
  sortdate: string;
  parentSealNumber: string;
  parentUldNumber: string;
  parentLoadId: string;
  parentMvmtNum: string;
  parentSortDate: string;
}

export interface GroupErrorReports {
  response: {
    errorReports: GroupError[];
  };
}

export interface GroupError {
  timestamp: string;
  location: string;
  errorMessage: string;
  deviceName: string;
  trackNo: string;
  sealNum: string;
  uldNum: string;
  loadId: string;
  mvmtNum: string;
  sortdate: string;
  parentSealNumber: string;
  parentUldNumber: string;
  parentLoadId: string;
  parentMvmtNum: string;
  parentSortDate: string;
}
