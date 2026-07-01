import {
  ReportCluster,
  Reports,
} from 'src/app/core/enums/role-permissions.enum';
import { AgedRetailStatus } from 'src/app/core/models/reports/reports.model';

export const CONSTS = {
  HEADER: $localize`Reports`,
  EXCEL_FILE_NAME: $localize`ExcelSheet`,
  EXCEL_SHEET_NAME: $localize`Sheet1`,
};

export const sortCodeAllOption = {
  label: $localize`All`,
  value: 'ALL',
};

export type ReportButton = {
  text: string;
  enum?: Reports;
  downloadOnly: boolean;
  hasArrowIcon?: boolean;
};

export type ReportGroup = {
  header: string;
  buttons: ReportButton[];
  hasAltSpacing: number;
  enum: ReportCluster;
};

//REPORT GROUPS//////////////////////////////////////
const POSTION_BASED: ReportGroup = {
  header: $localize`Position Based`,
  buttons: [
    {
      text: $localize`Outbound Extract`,
      enum: Reports.OUTBOUND_EXTRACT,
      downloadOnly: false,
      hasArrowIcon: true,
    },
    {
      text: $localize`Outbound Scan`,
      enum: Reports.OUTBOUND_SCAN,
      downloadOnly: false,
      hasArrowIcon: true,
    },
    {
      text: $localize`Manifest`,
      enum: Reports.MANIFEST,
      downloadOnly: false,
      hasArrowIcon: true,
    },
    {
      text: $localize`ULD Extract`,
      enum: Reports.ULD_EXTRACT,
      downloadOnly: false,
      hasArrowIcon: true,
    },
  ],
  hasAltSpacing: 0,
  enum: ReportCluster.POSTION_BASED,
};

export const INVENTORY: ReportGroup = {
  header: $localize`Inventory`,
  buttons: [
    {
      text: $localize`Location Inventory`,
      enum: Reports.LOCATION_INVENTORY,
      downloadOnly: true,
    },
    {
      text: $localize`Group Inventory`,
      enum: Reports.GROUP_INVENTORY,
      downloadOnly: true,
    },
  ],
  hasAltSpacing: 0,
  enum: ReportCluster.INVENTORY,
};

export const ERRORS: ReportGroup = {
  header: $localize`Errors`,
  buttons: [
    {
      text: $localize`Location Error`,
      enum: Reports.LOCATION_ERROR,
      downloadOnly: true,
    },
    {
      text: $localize`Group Error`,
      enum: Reports.GROUP_ERROR,
      downloadOnly: true,
    },
  ],
  hasAltSpacing: 0,
  enum: ReportCluster.ERRORS,
};

export const EDI: ReportGroup = {
  header: $localize`EDI`,
  buttons: [
    {
      text: $localize`EDI Report`,
      enum: Reports.EDI_REPORT,
      downloadOnly: true,
    },
    {
      text: $localize`EDI Group Report`,
      enum: Reports.EDI_GROUP_REPORT,
      downloadOnly: true,
    },
    {
      text: $localize`EDI Error Report`,
      enum: Reports.EDI_ERROR_REPORT,
      downloadOnly: true,
    },
    {
      text: $localize`EDI Group Error Report`,
      enum: Reports.EDI_GROUP_ERROR_REPORT,
      downloadOnly: true,
    },
  ],
  hasAltSpacing: 0,
  enum: ReportCluster.EDI,
};

const REVENUE_RECOVERY: ReportGroup = {
  header: $localize`Revenue Recovery`,
  buttons: [
    {
      text: $localize`Revenue Recovery Audit`,
      enum: Reports.REVENUE_RECOVERY_AUDIT,
      downloadOnly: false,
      hasArrowIcon: true,
    },
  ],
  hasAltSpacing: -16,
  enum: ReportCluster.REVENUE_RECOVERY,
};

const INBOUND: ReportGroup = {
  header: $localize`Inbound`,
  buttons: [
    {
      text: $localize`Inbound Extract`,
      enum: Reports.INBOUND_EXTRACT,
      downloadOnly: false,
      hasArrowIcon: true,
    },
    {
      text: $localize`Warehouse Scan`,
      enum: Reports.WAREHOUSE_SCAN,
      downloadOnly: false,
      hasArrowIcon: true,
    },
  ],
  hasAltSpacing: -20,
  enum: ReportCluster.INBOUND,
};

const OTHER: ReportGroup = {
  header: $localize`Other`,
  buttons: [
    {
      text: $localize`Exception Scans`,
      enum: Reports.EXCEPTIONS_SCANS,
      downloadOnly: false,
      hasArrowIcon: true,
    },
    {
      text: $localize`Heavygoods Forecast`,
      enum: Reports.HEAVYGOODS_FORECAST,
      downloadOnly: false,
      hasArrowIcon: true,
    },
  ],
  hasAltSpacing: -20,
  enum: ReportCluster.OTHER,
};

const BLANK: ReportGroup = {
  header: '',
  buttons: [],
  hasAltSpacing: -16,
  enum: ReportCluster.OTHER,
};

export const SCI: ReportGroup = {
  header: $localize`SCI`,
  buttons: [
    {
      text: $localize`Sci Report`,
      enum: Reports.SCI_REPORT,
      downloadOnly: true,
      hasArrowIcon: false,
    },
    {
      text: $localize`Sci Error Report`,
      enum: Reports.SCI_ERROR,
      downloadOnly: true,
      hasArrowIcon: false,
    },
  ],
  hasAltSpacing: 0,
  enum: ReportCluster.SCI,
};
////////////////////////////////////////////////
export const REPORT_BUTTON_GROUPS: ReportGroup[][] = [
  [POSTION_BASED, INVENTORY, ERRORS, EDI],
  [REVENUE_RECOVERY, INBOUND, OTHER, BLANK],
];

export const MOCK_ROUTES = [
  {
    label: $localize`All`,
    value: $localize`All`,
  },
  {
    label: $localize`Route 1`,
    value: $localize`Route 1`,
  },
  {
    label: $localize`Route 2`,
    value: $localize`Route 2`,
  },
  {
    label: $localize`Route 3`,
    value: $localize`Route 3`,
  },
  {
    label: $localize`Route 4`,
    value: $localize`Route 4`,
  },
  {
    label: $localize`Route 5`,
    value: $localize`Route 5`,
  },
  {
    label: $localize`Route 6`,
    value: $localize`Route 6`,
  },
];

export const AGED_RETAIL_STATUS_PDF_REPORT = {
  NAME: $localize`RETAIL INVENTORY`,
  COLUMNS: [
    $localize`RETURN TO UPS`,
    $localize`TRACKNO`,
    $localize`EVENT`,
    $localize`Time`,
  ],
  DATA_FIELDS: [
    'returnToUps',
    'trackno',
    'event',
    'time',
  ] as (keyof AgedRetailStatus)[],
};
