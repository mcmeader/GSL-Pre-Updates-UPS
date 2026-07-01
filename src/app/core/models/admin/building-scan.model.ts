export type GetAllBuildingScan = {
  response: {
    exceptionCodes: BuildingScanAdmin[];
  };
};

export type EnableDisableRequest = {
  exceptionCodes: EnableDisable[];
};

export type BuildingScanAdmin = {
  description: string;
  reason: string;
  status: string | null;
  resolution: string | null;
  enable: boolean;
  //unused in FE
  id?: string | number;
  allowFutureDate?: boolean;
  displayOrder?: number;
};

export type EnableDisable = {
  site: boolean;
  group: boolean;
  description: string;
  enableSite: boolean;
  enableGroup: boolean;
};
