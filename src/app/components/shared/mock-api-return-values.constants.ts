import { HttpErrorResponse } from '@angular/common/http';
import { UserRoles } from 'src/app/core/enums';
import { GetAllAdls } from 'src/app/core/models/admin/adl.model';
import { BuildingScanAdmin } from 'src/app/core/models/admin/building-scan.model';
import {
  Country,
  GetLinkedSitesByGroup,
  Location,
  LocationGroup,
  LocationProfile,
} from 'src/app/core/models/admin/location-admin.model';
import { Operations } from 'src/app/core/models/admin/operations.model';
import { GetUser, UserAdmin } from 'src/app/core/models/admin/user-admin.model';
import {
  Depart,
  DepartLoads,
  DepartManualLoadRequest,
} from 'src/app/core/models/arrive-depart/depart.model';
import { EnhancedInboundScanResponse } from 'src/app/core/models/inbound/enhanced-inbound-scan';
import { InboundScanResponse } from 'src/app/core/models/inbound/inbound-scan';
import { WarehouseOutbound } from 'src/app/core/models/inbound/warehouse-scan';
import { DEFAULT_LANGUAGE } from 'src/app/core/models/languages.model';
import {
  PackageStatusDetails,
  PackageStatusResponse,
} from 'src/app/core/models/package-status-details.model';
import {
  GetTestTrackingInformationResponse,
  TestTrackingInformationRequest,
} from 'src/app/core/models/pdws/test-tracking-information.model';
import {
  ActiveCarryOverLoads,
  ActiveCarryOverLoadsResponse,
} from 'src/app/core/models/position-operations/carry-over-loads.model';
import { Methods } from 'src/app/core/models/position-operations/clear-security-screening.model';
import { Movements } from 'src/app/core/models/position-operations/end-outbound-scan-gle';
import { InterceptSummaryResponse } from 'src/app/core/models/position-operations/intercepts.model';
import { GleLoadsResponse } from 'src/app/core/models/position-operations/outbound-scan-gle.model';
import {
  GroupError,
  LocationError,
} from 'src/app/core/models/reports/error-reports.model';
import {
  EDIErrorReport,
  EDIGroupReport,
  EDIReport,
  ExceptionScans,
  GroupErrorReport,
  GroupInventory,
  HeavyGoodsForecast,
  InboundExtract,
  LocationInventory,
  Manifest,
  OutboundExtract,
  RevenueRecoveryAudit,
  UldExtractReport,
} from 'src/app/core/models/reports/reports.model';
import {
  CountryLimits,
  RevenueRecoveryResponse,
} from 'src/app/core/models/revenue-recovery/revenue-recovery';
import { SortCodes } from 'src/app/core/models/sort-code.model';
import { WarehouseScan } from './table/warehouse-scan-table/warehouse-scan-table.constant';

export const MOCK_LOCATIONS_BY_GROUP: Location[] = [
  {
    id: 9734559,
    locationCode: 'TESTCODE',
    locationName: 'TESTNAME',
    portCode: 'TESTPORT',
    pkgSlic: '2425',
    country: 'IT',
    region: '16',
    district: '01',
    timeZone: 'EST',
    // groupCode: 'ZZ',
    messaging: true,
    // apiKey: true,
    hasApiKey: true,
    locationGroups: [],
  },
  {
    id: 9734559,
    locationCode: 'TESTCODE',
    locationName: 'TESTNAME',
    portCode: 'TESTPORT',
    pkgSlic: '2425',
    country: 'IT',
    region: '16',
    district: '01',
    timeZone: 'EST',
    // groupCode: 'ZZ',
    messaging: true,
    // apiKey: true,
    hasApiKey: true,
    locationGroups: [],
  },
  {
    id: 9734559,
    locationCode: 'TESTCODE',
    locationName: 'TESTNAME',
    portCode: 'TESTPORT',
    pkgSlic: '2425',
    country: 'IT',
    region: '16',
    district: '01',
    timeZone: 'EST',
    // groupCode: 'ZZ',
    messaging: true,
    // apiKey: true,
    hasApiKey: true,
    locationGroups: [],
  },
  {
    id: 9734559,
    locationCode: 'TESTCODE',
    locationName: 'TESTNAME',
    portCode: 'TESTPORT',
    pkgSlic: '2425',
    country: 'IT',
    region: '16',
    district: '01',
    timeZone: 'EST',
    // groupCode: 'ZZ',
    messaging: true,
    // apiKey: true,
    hasApiKey: true,
    locationGroups: [],
  },
];

export const MOCK_ALL_COUNTRIES: Country[] = [
  {
    isoCode: 'GG',
    postalPattern: '^[A-Z0-9]{1,6}$',
    defaultCurrency: 'GBP',
    polDivOne: 'ALLOWED',
    polDivThree: 'ALLOWED',
    postalCode: 'ALLOWED',
    unit: 'I',
  },
  {
    isoCode: 'KV',
    postalPattern: '^[A-Z0-9]{1,6}$',
    defaultCurrency: 'EUR',
    polDivOne: 'ALLOWED',
    polDivThree: 'ALLOWED',
    postalCode: 'ALLOWED',
    unit: 'I',
  },
  {
    isoCode: 'PR',
    postalPattern: '^[0-9]{5}$',
    defaultCurrency: 'USD',
    polDivOne: 'ALLOWED',
    polDivThree: 'ALLOWED',
    postalCode: 'REQUIRED',
    unit: 'I',
  },
  {
    isoCode: 'RS',
    postalPattern: '^[A-Z0-9]{1,6}$',
    defaultCurrency: 'EUR',
    polDivOne: 'ALLOWED',
    polDivThree: 'ALLOWED',
    postalCode: 'ALLOWED',
    unit: 'I',
  },
];

export const MOCK_LOCATION_GROUPS: LocationGroup[] = [
  {
    id: 622912,
    version: 3,
    code: 'R16D79',
    name: 'Region 16, District 79',
    siteCount: 7,
  },
  {
    id: 47259373,
    version: 1,
    code: 'CUSTSOLU',
    name: 'CUSTOMER SOLUTIONS',
    siteCount: 5,
  },
  {
    id: 3191872,
    version: 7,
    code: 'FREIGHT',
    name: 'Freight',
    siteCount: 2,
  },
  {
    id: 2024,
    version: 0,
    code: 'R17D12',
    name: 'Region 17, District 12',
    siteCount: 12,
  },
];

export const MOCK_LOCATION_PROFILE: LocationProfile = {} as LocationProfile; // TODO: update these properties so they reflect latest model changes

export const MOCK_USER: UserAdmin = {
  version: 1,
  loginId: '1',
  familyName: 'Scott',
  givenName: 'Michael',
  email: 'michael.scott@ups.com',
  enabled: true,
  locationCode: 'PECHT',
  locationId: 4234234,
  locationName: 'PECHT',
  locationGroupCode: 'TEST',
  locationGroupId: 23423948,
  locationGroupName: 'TEST',
  userType: 'H',
  defaultLanguage: DEFAULT_LANGUAGE,
  roleName: UserRoles.ADMIN,
  handheldSupervisor: true,
  sciIndicator: 0,
};

export const MOCK_GET_USER: GetUser = {
  code: 200,
  status: '',
  response: {
    user: MOCK_USER,
  },
};

export const MOCK_ADLS: GetAllAdls = {
  response: {
    adlOverview: [
      {
        loop: 'QA1',
        adls: [
          {
            uapPublicId: '24805611',
            name: 'CONCORDE INSURANCE',
          },
          {
            uapPublicId: '24778744',
            name: 'HOCKEY SUPERSTORE',
          },
          {
            uapPublicId: '34763804',
            name: 'PECHT UAP 4',
          },
          {
            uapPublicId: '59572476',
            name: 'PECHT UAP 6',
          },
        ],
      },
      {
        loop: '01A',
        adls: [
          {
            uapPublicId: '59572476',
            name: 'PECHT UAP 6',
          },
          {
            uapPublicId: '34763804',
            name: 'PECHT UAP 4',
          },
        ],
      },
      {
        loop: 'TRA',
        adls: [
          {
            uapPublicId: '29163439',
            name: 'SOURIS HARBOUR AUTHORITY',
          },
          {
            uapPublicId: '34763804',
            name: 'PECHT UAP 4',
          },
          {
            uapPublicId: '59572479',
            name: 'PECHT UAP 8',
          },
          {
            uapPublicId: '59572476',
            name: 'PECHT UAP 6',
          },
          {
            uapPublicId: '24805612',
            name: 'THE TURRET BELL',
          },
        ],
      },
      {
        loop: 'QA1',
        adls: [],
      },
    ],
  },
};

export const MOCK_LINKED_SITES: GetLinkedSitesByGroup = {
  code: 200,
  status: 'OK',
  response: {
    linkedSitesPerGroup: [
      {
        id: 242197977,
        code: 'ONMIS',
        name: 'MISSISSAUGA CENTER ',
        slic: '4645',
      },
      {
        id: 383357720,
        code: 'DEBIN',
        name: 'DEBIN',
        slic: '9543',
      },
      {
        id: 316957548,
        code: 'NLHEE',
        name: 'HEERENVEEN',
        slic: '9255',
      },
    ],
  },
};
export const MOCK_EXCEPTIONS: BuildingScanAdmin[] = [
  {
    id: 2,
    description: '>CARRIER LMT',
    reason: 'EX',
    status: 'PD',
    resolution: null,
    allowFutureDate: false,
    displayOrder: 1,
    enable: true,
  },
  {
    id: 143,
    description: 'ABANDONMENT',
    reason: '8D',
    status: 'R2',
    resolution: null,
    allowFutureDate: false,
    displayOrder: 2,
    enable: false,
  },
  {
    id: 3,
    description: 'ADDL HANDLE',
    reason: 'U2',
    status: 'PD',
    resolution: null,
    allowFutureDate: false,
    displayOrder: 3,
    enable: false,
  },
];

export const mockEdiGroupReports: EDIGroupReport[] = [
  {
    groupId: 0,
    loccode: 'DECGN',
    pickupDate: '09/10/2024 12:00:00 AM',
    timestamp: '09/10/2024 07:28:32 AM',
    reference: 'UPS-FLJAC-N1125C3PGT  UPST875560 UPS-FLTPT-L',
    shipper: 'X3431F',
    totalCount: '90',
    trackRef: '1ZX3431FYW27248417',
    success: 'Success',
  },
];

export const mockEdiErrorReports: EDIErrorReport[] = [
  {
    locCode: 'PECHT',
    insertTime: '09/09/2024 09:17:04 PM',
    shipper: 'st SortDat',
    pickupDate: 'DORGCNYC',
    reference: '= null; DTNCNYCD = null; DTNPSLCD = null; Ev',
    count: 'SRSNCD ',
    message: 'OPSYS WEB SERVICE CALL MADE AND RETURN CODE IS NOT EQUAL TO 000',
  },
];

export const mockErrorReports: GroupErrorReport[] = [
  {
    groupId: 0,
    locCode: 'PECHT',
    insertTime: '09/09/2024 09:17:04 PM',
    shipper: 'st SortDat',
    pickupDate: 'DORGCNYC',
    reference: '= null; DTNCNYCD = null; DTNPSLCD = null; Ev',
    count: 'SRSNCD ',
    message: 'OPSYS WEB SERVICE CALL MADE AND RETURN CODE IS NOT EQUAL TO 000',
  },
];

export const mockEDIReport: EDIReport[] = [
  {
    loccode: 'CAWEL',
    pickupDate: '11-11-2023',
    timestamp: '11-11-2023 12:12',
    reference: 'UPS-CALAH-T114LB6P4G  UPST181666 UPS-CAWEL-L',
    shipper: 'B8C108',
    totalCount: 32,
    trackRef: '1ZB8C1083A05911251',
    success: true,
  },
];

export const mockHttpErrorResponse = (url: string) => {
  return new HttpErrorResponse({
    error: 'test',
    url,
    status: 400,
    statusText: 'Bad Request',
  });
};

export const mockLocationInventoryReport: LocationInventory[] = [
  {
    app: 'GPD',
    location: 'DEBIN',
    name: 'DEBIN',
    countryCode: 'DE',
    slic: '9543',
    region: '16',
    district: '10',
    model: 'TC26',
    os: '11',
    serialNumber: 'SN:10337522500406',
    currentVersion: '5.1.4.0',
    staged: '5.3.1.0',
    lastUpdate: '10/05/2017 04:18:23 PM',
    simIccid: 'ICCID:',
    gprs: 'FALSE',
  },
];

export const mockGroupInventoryReport: GroupInventory[] = [
  {
    app: 'TPD',
    location: 'RSBEL',
    name: 'RSBEL',
    countryCode: 'RS',
    slic: '2985',
    region: '16',
    district: '09',
    model: 'SYMBOL MC3000C50B',
    os: '5.0.1400',
    serialNumber: '05168520103738',
    currentVersion: '4.1.2.0',
    staged: '4.2.0.0',
    lastUpdate: '2012-09-11T09:11:33.213+00:00',
    simIccid: '',
    gprs: 0,
  },
];

export const mockLocationError: LocationError[] = [
  {
    timestamp: '',
    location: 'ILHAI',
    errorMessage: 'clsulo.doesNotExist',
    deviceName: 'TEST',
    trackNo: '7DaysOld',
    sealNum: 'AZA34504UPS',
    uldNum: 'AZA34504UPS',
    loadId: 'AZA34504UPS',
    mvmtNum: 'R53',
    sortdate: '2023-06-07',
    parentSealNumber: 'AZA34504UPS',
    parentUldNumber: 'AZA34504UPS',
    parentLoadId: 'AZA34504UPS',
    parentMvmtNum: 'AZA34504UPS',
    parentSortDate: '2023-06-07',
  },
];

export const mockGroupError: GroupError[] = [
  {
    timestamp: '',
    location: 'ILHAI',
    errorMessage: 'clsulo.doesNotExist',
    deviceName: 'TEST',
    trackNo: '7DaysOld',
    sealNum: 'AZA34504UPS',
    uldNum: 'AZA34504UPS',
    loadId: 'AZA34504UPS',
    mvmtNum: 'R53',
    sortdate: '2023-06-07',
    parentSealNumber: 'AZA34504UPS',
    parentUldNumber: 'AZA34504UPS',
    parentLoadId: 'AZA34504UPS',
    parentMvmtNum: 'AZA34504UPS',
    parentSortDate: '2023-06-07',
  },
];

export const mockInboundExtract: InboundExtract[] = [
  {
    extract:
      '5120FS20231214142909666010CA1375 1ZTR11110291081138                 20231214151112111PECHT              20231214T12023121402              1201001375 05',
  },
];

export const mockWarehouseScan: WarehouseScan[] = [
  {
    trackingNumber: '1ZW16IDS0917697563',
    sortDate: '12/14/2023',
    sortCode: 'T1',
    location: 'IWMACBL0102',
    flex: '',
    reason: '',
    status: '',
  },
];

export const mockOutboundExtract: OutboundExtract[] = [
  {
    site: 'GBNTG',
    cc: 'GB',
    slic: '3413',
    uldNumber: 'UPST12345',
    sealControlNumber: 'SC4196206569',
    trackingNumber: '1Z1RNP3Z2301332399',
    sortDate: '1/3/2024',
    scanDateTime: '1/3/2024  9:18:35 AM',
    userId: 'VCHILUKA',
  },
];

export const mockRevenueRecoveryAudit: RevenueRecoveryAudit[] = [
  {
    sortDate: '12/17/2023',
    sortCode: '07',
    auditType: 'Additional Handling',
    trackingNumber: '1ZHITTST0112345834',
    length: '36',
    width: '33',
    height: '33',
    weight: '12',
    timestamp: '12/17/2023  3:54:00 AM',
  },
];

export const mockExceptionScans: ExceptionScans[] = [
  {
    trackingNumber: '1ZE31081FD28308841',
    locationCode: 'ILBES1',
    slic: 'MI10',
    userId: 'UPSMIIMMS',
    scanTime: '11-11-2023 12:12',
    reason: '36',
    status: '',
    resolution: 'BC',
  },
];

export const mockOperations: Operations[] = [
  {
    ULDNumber: 'UPSTZ2020',
    ULDType: 'Trailer - T',
    loadCreateDate: '2020-08-08',
    destCC: 'GB',
    destSLIC: '162',
    destSort: 'Sunrise - S',
    serviceLevel: 'GND',
    date: '2024-11-11',
    arriveDate: '2024-11-11',
    uldNumber: 'UPSTZ2020',
    uldType: 'Trailer - T',
  },
];

export const mockDepart: Depart[] = [
  {
    departDate: '2024-05-29',
    departTime: '15:16',
    ULDNumber: 'UPSTBAGS1',
    ULDType: 'T',
    loadCreateDate: '2024-05-29',
    destCC: 'GB',
    destSLIC: '1235',
    destSort: 'A',
    serviceLevel: '1DA',
    localTime: '22:44',
    theList: '',
  },
];
export const mockSortCodes: SortCodes[] = [
  {
    sorttype: 'T1',
  },
];

export const mockMethods: Methods[] = [
  {
    shortText: 'XR3',
    code: 'MANUAL X-RAY',
  },
];

export const mockMovements: Movements[] = [
  {
    mvmtNumber: 'NOTEMA2',
    mvmtType: 'G',
    arriveDate: '2024-09-20',
    departDate: '2024-09-20',
    loc: '1268522672',
  },
];

export const mockManifest: Manifest[] = [
  {
    recordType: '070',
    cc: 'GB',
    slic: '3413',
    userId: 'SANJANA',
    trackNum: '1Z1801790209196769',
    scanTime: '19-09-2024 11:15',
    ref: '1REF6780',
  },
  {
    recordType: '070',
    cc: 'GB',
    slic: '3413',
    userId: 'SANJANA',
    trackNum: '1Z1801790209199971',
    scanTime: '19-09-2024 11:15',
    ref: '1REF6780',
  },
];

export const mockUldExtractReport: UldExtractReport[] = [
  {
    locCode: 'GBNTG',
    originSort: 'L',
    sortdate: '2024-10-02',
    uldNumber: 'UPST10224',
    uldType: 'T',
    trackingnumber: '1Z1801790134512219',
    eventtime: '2024-10-02',
    username: 'ASHWINI',
    destSlic: '3459',
    destSort: 'N',
  },
];
export const mockPackageStatusResponse: PackageStatusResponse = {
  code: 200,
  status: 'success',
  deviceStatus: 'Active',
  response: {
    intercept: false,
    localIntercept: false,
    msg: '',
    userName: '',
    scanDir: '',
    scanTime: '',
    loadKey: '',
    movement: '',
    status: 'HOLD INSP',
    uld: 0,
    uldType: '',
    loadChart: '',
    smartValues: {
      id: '',
      version: '',
      insertTime: '',
      updateTime: '',
      changeId: '',
      country: '',
      slic: '',
      trackNum: '1Z2S9JB81263363996',
      code: '',
      reason: 'LP',
      msgName: '',
      flex0CommVeri: false,
      flex1HazMat: false,
      flex2Owgt: false,
      flex3sec: false,
      flex4SatDel: false,
      flex6Edi: false,
      flex8CooC: false,
      flex9CooT1: false,
      flex10CooT2: false,
      flex11Cons: false,
      flex12Gcc: false,
      flex13DocAud: false,
      flex14UnknShip: false,
      sortDate: '30 Sep 24',
      intlsortCode: 'L1',
      loadChart: 'SLHN1',
      childLoadChart: 'FR09659T1',
      destCountry: 'FR',
      destPostal: '',
      dryIceIndicator: false,
      hazMatIndicator: false,
      gioIndicator: false,
      packageDesignation: '',
      upsPremier: '',
      upsPremierIndicator: false,
      f: '',
      forceStatusCall: false,
      odcList: [],
      status: '',
      opsysEvents: [],
      currentStatusMultiList: [],
      currentStatusMultiListAsString: '',
      currentStatusMultiListOrdered: [],
    },
    flex: ' Edi CooT1',
    tracknum: '1Z2S9JB81263363996',
    adrPoints: 0,
    caPackageIndicator: '',
    hazMatIndicator: '',
    showDetails: true,
  },
};

export const packageStatusDetails: PackageStatusDetails = {
  trackingNumber: '1Z2S9JB81263363996',
  reason: 'LP',
  equipmentNumber: 0,
  scanTime: '',
  destination: 'FR',
  sortCode: '',
  equipmentType: '',
  movement: '',
  userId: '',
  loadChart: '',
  status: 'HOLD INSP',
  sortDate: '30 Sep 24',
  loadKey: '',
  flex: ' Edi CooT1',
  childLoad: 'FR09659T1',
};

export const heavygoodsForecast: HeavyGoodsForecast[] = [
  {
    trackingNumber: '1ZW3A5480314285859',
    shipperNumber: '',
    serviceType: 'GND',
    plannedPickupDate: '2024-01-10',
    actualPickupDate: '2024-01-10',
    actualPickupTime: '23:59:00',
    needate: '2024-01-10',
    neetime: '23:59:00',
    uldNumber: 'UPS1234',
    plannedPickup: '2024-01-10',
    originSlic: '1234',
    inboundSlic: '1234',
    finalDestSlic: '1234',
    pickupUserId: 'Mw123',
    pickupCustomerName: 'NAME',
    pickupAddress: '123 ROAD',
    pickupCity: 'CITY',
    pickupState: 'NJ',
    pickupPostal: '01010',
    weight: '75',
    unit: 'LB',
    size: '19.4IN * 12.4IN * 10.0IN',
    accessorialDetails: 'Details',
    actualSlic: '1234',
  },
];

export const mockWarehouseOutbound: WarehouseOutbound[] = [
  {
    item: '1Z7ETB6V2995084941',
    sortCode: 'D1',
    sortDate: '2024-09-29',
    code: 'NOT ON FILE',
    reason: '',
    status: '',
    flex: '',
  },
  {
    item: '1Z1117WWE100128063',
    sortCode: 'D1',
    sortDate: '2024-09-29',
    code: 'NOT ON FILE',
    reason: '',
    status: '',
    flex: '',
  },
];

export const arriveManualLoad = {
  origCC: 'US',
  origSlic: '0759',
  origSort: '04',
  destCC: 'US',
  destSLIC: '0759',
  destSort: '04',
  equipmentNumber: 'UPST23456',
  equipmentType: '04',
  sortDate: '2024-10-18',
  loadServiceLevel: '004',
  arrivalTime: '1042',
  localTime: '1042',
};

export const MOCK_TEST_TRACKING_INFORMATION_RESPONSE: GetTestTrackingInformationResponse =
  {
    code: 200,
    status: 'success',
    response: {
      trackingList: [
        {
          testTrackingNo: '2222222222',
          testLength: '8',
          testHeight: '8',
          testWidth: '8',
          testWeight: '8',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '9999999999',
          testLength: '9',
          testHeight: '9',
          testWidth: '9',
          testWeight: '9',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555546',
          testLength: '8',
          testHeight: '8',
          testWidth: '8',
          testWeight: '8',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555547',
          testLength: '8',
          testHeight: '8',
          testWidth: '8',
          testWeight: '8',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555519',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555549',
          testLength: '8',
          testHeight: '8',
          testWidth: '8',
          testWeight: '8',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555539',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555514',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555512',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555538',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555528',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111565519',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555551',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
        {
          testTrackingNo: '1Z1111111111555548',
          testLength: '80',
          testHeight: '80',
          testWidth: '80',
          testWeight: '80',
          locationId: 'PECHT',
        },
      ],
      locationId: 'PECHT',
    },
  };

export const MOCK_TEST_TRACKING_INFORMATION_REQUEST: TestTrackingInformationRequest =
  {
    locationId: 'PECHT',
    testHeight: '80',
    testLength: '80',
    testWeight: '80',
    testWidth: '80',
    testTrackingNo: '9999999999',
  };

export const MOCK_ENHANCED_INBOUND_SCAN_RESPONSE: EnhancedInboundScanResponse =
  {
    response: {
      responses: [
        {
          request: {
            sortDate: '2024-12-09',
            sortCode: 'D1',
            trackingNumber: '1ZCTFQBO3615438262',
          },
          opsysData: {
            status: 'HOLD INSP',
            reason: 'LK',
            flex: '',
          },
          enrichedData: {
            col1: 'LL',
            col2: 'FLEX TEST',
            col3: 'BZF8YRG2',
          },
          status: {
            flexTestRequired: false,
            completed: true,
            acasHold: false,
            showButton: false,
            trackingNumUpdateReq: false,
          },
        },
        {
          request: {
            sortDate: '2024-12-09',
            sortCode: 'D1',
            trackingNumber: '1ZCTFQBO3615438262',
          },
          opsysData: {
            status: 'INSPECT',
            reason: 'HX',
            flex: '',
          },
          enrichedData: {
            col1: 'HY',
            col2: 'IMAGE DOCS',
            col3: 'BZF8YRG2',
          },
          status: {
            flexTestRequired: false,
            completed: true,
            acasHold: false,
            showButton: false,
            trackingNumUpdateReq: false,
          },
        },
      ],
    },
  };

export const MOCK_INBOUND_SCAN_RESPONSE: InboundScanResponse = {
  code: 200,
  status: 'success',
  deviceStatus: 'Active',
  response: {
    webResponse: [
      {
        request: {
          sortDate: '2024-12-11',
          sortCode: 'L1',
          trackingNumber: '1ZAO5UCF2775687285',
        },
        inboundList: [
          {
            response: {
              status: 'HOLD',
              reason: 'LP',
              flex: ' T1',
            },
          },
        ],
      },
      {
        request: {
          sortDate: '2024-12-11',
          sortCode: 'L1',
          trackingNumber: '1ZERERID1444655868',
        },
        inboundList: [
          {
            response: {
              status: 'HOLD/INTL INTERCEPT',
              reason: 'HX',
              flex: ' T1',
            },
          },
          {
            response: {
              status: 'HOLD/INTL INTERCEPT',
              reason: 'LP',
              flex: ' T1',
            },
          },
        ],
      },
    ],
  },
};

export const DEPART_MANUAL_LOAD_REQUEST: DepartManualLoadRequest = {
  origCC: 'IT',
  origSlic: '1375',
  origSort: '03',
  destCC: 'GB',
  destSLIC: '3413',
  destSort: '07',
  equipmentNumber: 'TEST345',
  equipmentType: '01',
  sortDate: '2024-11-14',
  loadServiceLevel: '001',
  departTime: '1317',
  localTime: '1317',
};

export const mockDepartLoad: DepartLoads = {
  ...mockOperations[0],
  departDate: '2024-11-04',
};
export const MOCK_ADDITIONAL_HANDLING_REQUEST = {
  sortDate: '2024-12-18',
  sortCode: 'L1',
  trackingNumber: '1ZLBSXDW5284617679',
  intercept: false,
  localIntercept: false,
  sizeAudit: null,
  weightAudit: null,
  wWEF: null,
};

export const MOCK_REVENUE_RECOVERY_HANDLING_RESPONSE: RevenueRecoveryResponse =
  {
    code: 200,
    status: 'OK',
    message: 'Success',
  };

export const interceptSummaryResponse: InterceptSummaryResponse = {
  code: 200,
  deviceStatus: 'active',
  status: 'success',
  response: {
    intercepts: [
      {
        trackingNumber: '1Z9320939893893289939',
        status: 'Intercepted',
        interceptType: 'DCO',
        time: '09:15',
        date: 'May 6, 2023',
        reason: 'Deliv to Ap',
        packageScanInfo: {
          trackingNo: '1Z9320939893893289939',
          status: 'Intercepted',
        },
      },
    ],
  },
};

export const MOCK_SIZE_AUDIT_REQUEST = {
  sortDate: '2024-12-18',
  sortCode: 'L1',
  trackingNumber: '1ZLBSXDW5284617679',
  intercept: false,
  localIntercept: false,
  sizeAudit: {
    length: 1,
    width: 1,
    height: 1,
    pallet: false,
  },
  weightAudit: null,
  wWEF: null,
};

export const MOCK_WEIGTH_AUDIT_REQUEST = {
  sortDate: '2024-12-13',
  sortCode: 'L1',
  trackingNumber: '1Z6568YY1200043222',
  intercept: true,
  localIntercept: false,
  sizeAudit: null,
  weightAudit: {
    iweight: 1,
    fweight: 2,
    pallet: true,
  },
  wWEF: null,
};

export const MOCK_WWEF_REQUEST = {
  sortDate: '2024-12-13',
  sortCode: 'L1',
  trackingNumber: '1Z6568YY1200043222',
  intercept: true,
  localIntercept: false,
  sizeAudit: null,
  weightAudit: null,
  wWEF: {
    iweight: 1,
    fweight: 2,
    length: 3,
    width: 4,
    height: 5,
    destCC: 'US',
    pallet: true,
  },
};
export const MOCK_CARRY_OVER_LOADS: ActiveCarryOverLoads[] = [
  {
    uldNumber: 'UPST720230',
    uldType: 'T',
    sealNumber: '123456',
    loadKey: 'GB',
    loadChart: '162',
    movement: 'NOTEMA1',
    pkgCount: '245',
    loadCreateDate: 'August 8, 2020',
    origSort: 'Night - N',
    uldCount: '10',
    childLoads: [
      {
        uldNumber: 'UPST720230',
        uldType: 'T',
        loadKey: 'GB',
        uldCount: '0',
        pkgCount: '0',
        loadCreateDate: 'August 8, 2020',
        origSort: 'Night - N',
        childLoads: [],
      },
      {
        uldNumber: 'UPST720230',
        uldType: 'T',
        loadKey: 'GB',
        uldCount: '0',
        pkgCount: '0',
        loadCreateDate: 'August 8, 2020',
        origSort: 'Night - N',
        childLoads: [],
      },
    ],
  },
  {
    uldNumber: 'UPST0822',
    uldType: 'T',
    sealNumber: '546378',
    loadKey: 'LU',
    loadChart: '186',
    movement: 'NOTEMA1',
    pkgCount: '653',
    loadCreateDate: 'July 2, 2023',
    origSort: 'Night - N',
    uldCount: '8',
    childLoads: [],
  },
  {
    uldNumber: 'UPST66477',
    uldType: 'T',
    sealNumber: '653784',
    loadKey: 'LU',
    loadChart: '162',
    movement: 'NOTEMA1',
    pkgCount: '245',
    loadCreateDate: 'August 8, 2020',
    origSort: 'Night - N',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST66477',
    uldType: 'T',
    sealNumber: '123456',
    loadKey: 'DE',
    loadChart: '135',
    movement: 'NOTEMA1',
    pkgCount: '266',
    loadCreateDate: 'Febuary 2, 2023',
    origSort: 'Local - L',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST720230',
    uldType: 'T',
    sealNumber: '653784',
    loadKey: 'GB',
    loadChart: '254',
    movement: 'NOTEMA1',
    pkgCount: '653',
    loadCreateDate: 'March 9, 2022',
    origSort: 'Afternoon - A',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST1231',
    uldType: 'T',
    sealNumber: '8463729',
    loadKey: 'DE',
    loadChart: '304',
    movement: 'NOTEMA1',
    pkgCount: '983',
    loadCreateDate: 'May 6, 2025',
    origSort: 'Day - D',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST1206',
    uldType: 'T',
    sealNumber: '123456',
    loadKey: 'LU',
    loadChart: '653',
    movement: 'NOTEMA1',
    pkgCount: '982',
    loadCreateDate: 'June 4, 2022',
    origSort: 'Twilight - T',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPS90239',
    uldType: 'T',
    sealNumber: '8463729',
    loadKey: 'GB',
    loadChart: '162',
    movement: 'NOTEMA1',
    pkgCount: '245',
    loadCreateDate: 'June 9, 2024',
    origSort: 'Morning - M',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST0822',
    uldType: 'T',
    sealNumber: '653423',
    loadKey: 'DE',
    loadChart: '653',
    movement: 'NOTEMA1',
    pkgCount: '878',
    loadCreateDate: 'August 8, 2020',
    origSort: 'Sunrise - S',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST66477',
    uldType: 'T',
    sealNumber: '986534',
    loadKey: 'GB',
    loadChart: '134',
    movement: 'NOTEMA1',
    pkgCount: '543',
    loadCreateDate: 'April 2, 2021',
    origSort: 'Morning - M',
    childLoads: [],
    uldCount: '0',
  },
  {
    uldNumber: 'UPST1206',
    uldType: 'T',
    sealNumber: '9834251',
    loadKey: 'LU',
    loadChart: '154',
    movement: 'NOTEMA1',
    pkgCount: '248',
    loadCreateDate: 'May 5, 2023',
    origSort: 'Preload - P',
    childLoads: [],
    uldCount: '0',
  },
];

export const MOCK_GET_ACTIVE_LOADS_RESPONSE: ActiveCarryOverLoadsResponse = {
  code: 200,
  status: 'success',
  response: {
    carryOverLoads: MOCK_CARRY_OVER_LOADS,
  },
};

export const MOCK_GET_GLE_RESPONSE: GleLoadsResponse = {
  code: 200,
  status: 'success',
  response: {
    sortDate: '2024-12-12',
    sortCode: 'D',
    belt: 'TEST',
    bay: '0001',
    uloId: 1557319641,
    equipmentNumber: 'UPST45',
    sealNumber: 'SC3413165317',
    equipmentType: 'T',
    loadKeys: [
      {
        name: 'I_GLE_SDF5',
        origCountry: 'CN',
        origSlic: '0493',
        origPortcode: '0493',
        origSortcode: '03',
        origSortQual: '2',
        destCountry: 'US',
        destSlic: '4196',
        destPortcode: '4196',
        destSortcode: '03',
        destSortQual: '1',
        srvLevel: '002',
        mvmtType: 'G',
        mvmtNum: 'AD326',
        loadChart: 'SDF5',
        procCountry: 'CN',
        procSlic: '0493',
        procSortcode: '03',
        preference: 'CO',
        scanType: '03',
        procPortcode: '',
        selectedLoadName: '',
        loadType: '',
        procSortQual: '',
        flowType: '',
        carryover: false,
        bulk: false,
        usps: false,
        descrim: '',
        disposition: '',
        pkglocrole: '',
      },
    ],
  },
};

export const MOCK_COUNTRY_LIMITS: CountryLimits[] = [
  {
    countryCode: 'AE',
    countryName: 'UNITED ARAB EMIRATES',
    destination: 'Y',
    origin: 'Y',
    region: 'EMEA',
    maxLength_M: 300.0,
    maxWidth_M: 160.0,
    maxHeight_M: 160.0,
    maxWeight_M: 2000.0,
    maxLength_I: 110.0,
    maxWidth_I: 70.0,
    maxHeight_I: 67.0,
    maxWeight_I: 4410.0,
  },
];
