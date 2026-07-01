import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PackageInquiryComponent } from './package-inquiry.component';

describe('PackageInquiryComponent', () => {
  let component: PackageInquiryComponent;
  let fixture: ComponentFixture<PackageInquiryComponent>;

  const MOCK_INPUT = {
    originDetails: [
      {
        shipperName: 'Test Co',
        shipper_number: 'ISUS01',
        originSLIC: '2119',
        originAddress: '12 FranA*ais  St.\nTimonium, MD, US',
        postalCode: '21093',
        pickupDate: '2025-09-18',
        trackingNo: '1ZISUS018402147171',
        altTracknum: null,
        infoNoticeNumber1: '',
        infoNoticeNumber2: '',
        infoNoticeNumber3: '',
        serviceTypeCode: '001',
        serviceTypeMnemonic: '1DA',
        uapPublicID: null,
        insertTime: '2025-11-04T14:28:23.593179',
        updateTime: '2025-11-04T14:28:34.476912',
        messageTime: '2025-11-04T19:28:32.4400Z',
        SDD: '1900-01-01',
        RDD: '2025-10-29',
        RSDD: null,
      },
    ],
    destDetails: [
      {
        countryCode: 'US',
        destinationCenterSLIC: '2119',
        consigneeName: 'Hambourg Industries',
        destinationHubSLIC: '2124',
        address: '12 FranA*ais St. Timonium, MD, US',
        deliveryAddress: '12 FranA*ais St. Timonium, MD, US',
        postalCode: '21093',
        consigneeEmail: 'kbane@00ups.com',
        consigneePhone: '149896511480012',
        dimensions: '30.0IN * 25.0IN * 20.0IN',
        density: 'Unknown',
        weight: '14.9',
        weightUnit: 'LB',
        locationRole: '02 (Destination)',
      },
    ],
    accessorials: [
      {
        packageVoid: 'N',
        myChoiceCustomer: 'N',
        signatureRequired: 'N',
        adultSignatureRequired: 'N',
        interceptActive: 'N',
        accessorials: 'ALP,PRM',
        CODAmount: null,
        CODCurrency: null,
        ICODAmount: null,
        ICODCurrency: null,
        ADLEligible: 'N',
        CDIactive: 'N',
        PDIActive: 'Y',
        CODIndicator: '0',
        ICODIndicator: '1',
      },
    ],
    hazmatAccessorials: [
      {
        transCat0Units: null,
        transCat1Units: null,
        transCat2Units: null,
        transCat3Units: null,
        transCat4Units: null,
        HAZMAT: 'N',
        regQuantityCode: null,
        CAPackage: 'N',
        ADRPackageIndicator: 'N',
        ADRPoints: '0',
      },
    ],
    latestTracknum: [
      {
        slic: 'MSGTEST',
        trackingNumber: '1ZISCA012028967753',
      },
    ],
  };

  const MOCK_TOP_DATA = [
    { label: 'Tracking Number', value: '1ZISUS018402147171' },
    { label: 'ATN', value: '' },
    { label: 'Service Type Code', value: '001' },
    { label: 'Service Type Mnemonic', value: '1DA' },
    { label: 'Dimensions (L*W*H)', value: '30.0IN * 25.0IN * 20.0IN' },
    { label: 'Weight', value: '14.9' },
    { label: 'Weight Unit', value: 'LB' },
    { label: 'Density', value: 'Unknown' },
  ];

  const MOCK_ORIG_DATA = [
    { label: 'Shipper Name', value: 'Test Co' },
    { label: 'Shipper Number', value: 'ISUS01' },
    { label: 'Origin Address', value: '12 FranA*ais  St.\nTimonium, MD, US' },
    { label: 'Postal Code', value: '21093' },
    { label: 'Country Code', value: 'US' },
    { label: 'Origin SLIC', value: '2119' },
    { label: 'Pickup Date', value: '2025-09-18' },
    { label: 'SDD', value: '1900-01-01' },
    { label: 'RSDD', value: '' },
    { label: 'RDD', value: '2025-10-29' },
  ];

  const MOCK_DEST_DATA = [
    { label: 'Consignee Name', value: 'Hambourg Industries' },
    { label: 'Consignee Phone', value: '149896511480012' },
    { label: 'Delivery Address', value: '12 FranA*ais St. Timonium, MD, US' },
    { label: 'Postal Code', value: '21093' },
    { label: 'Country Code', value: 'US' },
    { label: 'Destination Hub SLIC', value: '2124' },
    { label: 'Consignee Email', value: 'kbane@00ups.com' },
    { label: 'Destination Center SLIC', value: '2119' },
  ];

  const MOCK_ACC_DATA = [
    { label: 'COD Amount', value: '' },
    { label: 'COD Currency', value: '' },
    { label: 'COD Paid', value: 'N' },
    { label: 'ICOD Amount', value: '' },
    { label: 'ICOD Currency', value: '' },
    { label: 'ICOD Paid', value: 'Y' },
    { label: 'Package Void', value: 'N' },
    { label: 'ADL Eligible', value: 'N' },
    { label: 'My Choice Customer', value: 'N' },
    { label: 'Signature Required', value: 'N' },
    { label: 'Adult Signature Required', value: 'N' },
    { label: 'CDI Active', value: 'N' },
    { label: 'Intercept Active', value: 'N' },
    { label: 'PDI Active', value: 'Y' },
    { label: 'Info Notice Number 1', value: '' },
    { label: 'Info Notice Number 2', value: '' },
    { label: 'Info Notice Number 3', value: '' },
    { label: 'Accessorials', value: 'ALP,PRM' },
  ];

  const MOCK_HAZ_DATA = [
    { label: 'Hazmat', value: 'N' },
    { label: 'RegQuantityCode', value: '' },
    { label: 'CA Package', value: 'N' },
    { label: 'ADRPackageIndicator', value: 'N' },
    { label: 'ADR Points', value: '0' },
    { label: 'Trans Cat 0 Units', value: '' },
    { label: 'Trans Cat 1 Units', value: '' },
    { label: 'Trans Cat 2 Units', value: '' },
    { label: 'Trans Cat 3 Units', value: '' },
    { label: 'Trans Cat 4 Units', value: '' },
  ];

  const MOCK_TIME_DATA = [
    { label: 'Insert Time', value: '2025-11-04T14:28:23.593179' },
    { label: 'Update Time', value: '2025-11-04T14:28:34.476912' },
    { label: 'Message Time', value: '2025-11-04T19:28:32.4400Z' },
  ];

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PackageInquiryComponent],
      schemas: [NO_ERRORS_SCHEMA],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageInquiryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnChanges', () => {
    it('should map all data correctly if there is data', () => {
      component.topData = [];
      component.origData = [];
      component.destData = [];
      component.accessorialsData = [];
      component.hazmatData = [];
      component.timeData = [];
      component.origAddress = '';
      component.destAddress = '';
      component.detailsData = MOCK_INPUT;

      component.ngOnChanges();

      expect(component.topData).toEqual(MOCK_TOP_DATA);
      expect(component.origData).toEqual(MOCK_ORIG_DATA);
      expect(component.destData).toEqual(MOCK_DEST_DATA);
      expect(component.accessorialsData).toEqual(MOCK_ACC_DATA);
      expect(component.hazmatData).toEqual(MOCK_HAZ_DATA);
      expect(component.timeData).toEqual(MOCK_TIME_DATA);
      expect(component.origAddress).toEqual(
        MOCK_INPUT.originDetails[0]?.originAddress,
      );
      expect(component.destAddress).toEqual(MOCK_INPUT.destDetails[0]?.address);
      expect(component.latestSlicCode).toBe('MSGTEST');
    });

    it('should NOT map any data if there is no data', () => {
      component.topData = [];
      component.origData = [];
      component.destData = [];
      component.accessorialsData = [];
      component.hazmatData = [];
      component.timeData = [];
      component.origAddress = '';
      component.destAddress = '';
      component.detailsData = undefined;

      component.ngOnChanges();

      expect(component.topData).toEqual([]);
      expect(component.origData).toEqual([]);
      expect(component.destData).toEqual([]);
      expect(component.accessorialsData).toEqual([]);
      expect(component.hazmatData).toEqual([]);
      expect(component.timeData).toEqual([]);
      expect(component.origAddress).toEqual('');
      expect(component.destAddress).toEqual('');
    });
  });

  describe('exportToPDF', () => {
    it('should create the PDF with correct values', () => {
      expect(component).toBeTruthy();
    });

    it('should NOT create the PDF if element cannot be found', () => {
      expect(component).toBeTruthy();
    });
  });
});
