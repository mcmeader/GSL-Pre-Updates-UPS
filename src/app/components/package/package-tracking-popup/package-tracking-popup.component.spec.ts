import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { of } from 'rxjs';

import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SpecialCharacters } from 'src/app/core/enums';
import {
  GetPackageHistoryBody,
  GetPackageInquiryBody,
} from 'src/app/core/models/package-tracking.model';
import { DataService } from 'src/app/core/services/data/data.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { MOCK_USER } from '../../shared/mock-api-return-values.constants';
import { MOCK_PACKAGE_HISTORY_EVENTS } from './package-history/package-history.constants';
import { PackageTrackingPopupComponent } from './package-tracking-popup.component';
import { PACKAGE_TABS } from './package-tracking.constants';

describe('PackageTrackingPopupComponent', () => {
  let component: PackageTrackingPopupComponent;
  let fixture: ComponentFixture<PackageTrackingPopupComponent>;
  const dialogMock = {
    // eslint-disable-next-line @typescript-eslint/no-empty-function
    close: () => {},
  };
  let dataServiceSpy: jasmine.SpyObj<DataService>;
  let serviceSpy: jasmine.SpyObj<UserService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  const mockPackageHistory: GetPackageHistoryBody = {
    response: {
      packageHistoryEvents: [MOCK_PACKAGE_HISTORY_EVENTS],
    },
  };

  const mockPackageInquiry: GetPackageInquiryBody = {
    response: {
      packageInquiry: [
        {
          originDetails: [
            {
              shipperName: 'Mobile Tester',
              shipper_number: '0ET6B4',
              originSLIC: '2780',
              originAddress: '100 QVC BLVD\nROCKY MOUNT, NC, US',
              postalCode: '27801',
              pickupDate: '2025-11-04',
              trackingNo: '1Z0ET6B45823085933',
              altTracknum: null,
              infoNoticeNumber1: '',
              infoNoticeNumber2: '',
              infoNoticeNumber3: '',
              serviceTypeCode: '001',
              serviceTypeMnemonic: '1DA',
              uapPublicID: null,
              insertTime: '2025-11-04T16:09:13.174125',
              updateTime: '2025-11-04T16:09:13.174125',
              messageTime: '2025-11-04T21:09:12.0210Z',
              SDD: '2025-11-05',
              RDD: null,
              RSDD: null,
            },
          ],
          destDetails: [
            {
              countryCode: 'US',
              destinationCenterSLIC: '2119',
              consigneeName: 'ccdw id',
              destinationHubSLIC: '2124',
              deliveryAddress: '12911 Fork Road Baldwin, MD, US',
              postalCode: '21013',
              consigneeEmail: 'ccdw@yopmail.com',
              consigneePhone: null,
              dimensions: '12.0IN * 10.0IN * 6.0IN',
              density: 'Residential',
              weight: '5',
              weightUnit: 'LB',
              locationRole: '02 (Destination)',
            },
          ],
          accessorials: [
            {
              packageVoid: 'N',
              myChoiceCustomer: 'N',
              signatureRequired: 'Y',
              adultSignatureRequired: 'N',
              interceptActive: 'N',
              accessorials: 'EVS,SAT,CNS,DCW,DDO',
              CODAmount: null,
              CODCurrency: null,
              ICODAmount: null,
              ICODCurrency: null,
              ADLEligible: 'N',
              CDIactive: 'N',
              PDIActive: 'Y',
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
              trackingNumber: '1Z0ET6B45823085933',
            },
          ],
        },
      ],
    },
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [PackageTrackingPopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [FormsModule, ReactiveFormsModule, IonicModule.forRoot()],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {
            searchQuery: '1Z01E9E16720647807',
          },
        },
        {
          provide: MatDialogRef,
          useValue: dialogMock,
        },
        {
          provide: DataService,
          useValue: jasmine.createSpyObj(DataService, [
            'getPackageDetailsById',
            'getPackageHistory',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(DataService, ['getCurrentUser$']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'updateLoadingModal',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PackageTrackingPopupComponent);
    component = fixture.componentInstance;

    serviceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    dataServiceSpy = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    serviceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    dataServiceSpy.getPackageHistory.and.returnValue(of(mockPackageHistory));
    dataServiceSpy.getPackageDetailsById.and.returnValue(
      of(mockPackageInquiry),
    );
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  function testGetDetails() {
    const expectedInquiry = {
      originDetails:
        mockPackageInquiry.response.packageInquiry[0].originDetails,
      destDetails: mockPackageInquiry.response.packageInquiry[0].destDetails,
      accessorials: mockPackageInquiry.response.packageInquiry[0].accessorials,
      hazmatAccessorials:
        mockPackageInquiry.response.packageInquiry[0].hazmatAccessorials,
      latestTracknum:
        mockPackageInquiry.response.packageInquiry[0].latestTracknum,
    };
    component.searchQuery = 'abc';
    component.currentUser = MOCK_USER;
    expect(dataServiceSpy.getPackageDetailsById).toHaveBeenCalledWith(
      'ABC',
      MOCK_USER.location,
    );
    expect(component.details).toEqual(expectedInquiry);
  }

  function testGetHistory() {
    const expectedHistory = MOCK_PACKAGE_HISTORY_EVENTS;
    expect(dataServiceSpy.getPackageHistory).toHaveBeenCalledWith(
      'ABC',
      MOCK_USER.location,
    );
    expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
    expect(component.history).toEqual(expectedHistory);
  }

  describe('ngOnInit', () => {
    it('should initialize popup data', () => {});
  });

  describe('updateTab', () => {
    it('should update tab from inquiry to history', () => {
      component.history = undefined;
      component.searchQuery = 'abc';
      component.currentUser = MOCK_USER;
      component.updateTab({
        detail: { value: PACKAGE_TABS.HISTORY },
      } as CustomEvent);
      testGetHistory();
    });

    it('should update tab from history to inquiry', () => {
      component.history = undefined;
      component.searchQuery = 'abc';
      component.currentUser = MOCK_USER;
      component.updateTab({
        detail: { value: PACKAGE_TABS.INQUIRY },
      } as CustomEvent);
    });
  });

  describe('clearSearch', () => {
    it('should clear search value', () => {
      component.searchQuery = 'abc';
      component.clearSearch();
      expect(component.searchQuery).toBe('');
    });
  });

  describe('keyPress', () => {
    it('should return if no search value', () => {
      component.history = {
        manifestHistory: [],
        addressValidationHistory: [],
        intercept: [],
        delivery: [],
        pickup: [],
        exception: [],
        buildingScan: [],
        handoverScan: [],
        packageForecast: [],
      };
      component.details = {
        originDetails: [],
        destDetails: [],
        accessorials: [],
        hazmatAccessorials: [],
        latestTracknum: [],
      };
      component.tab = PACKAGE_TABS.INQUIRY;
      component.searchQuery = '';
      component.keyPress({ key: 'Enter' } as KeyboardEvent);
      expect(dataServiceSpy.getPackageHistory).toHaveBeenCalledTimes(0);
      expect(dataServiceSpy.getPackageDetailsById).toHaveBeenCalledTimes(0);
    });

    it('should get details if on inquiry tab', () => {
      component.history = {
        manifestHistory: [],
        addressValidationHistory: [],
        intercept: [],
        delivery: [],
        pickup: [],
        exception: [],
        buildingScan: [],
        handoverScan: [],
        packageForecast: [],
      };
      component.details = {
        originDetails: [],
        destDetails: [],
        accessorials: [],
        hazmatAccessorials: [],
        latestTracknum: [],
      };
      component.searchQuery = 'abc';
      component.currentUser = MOCK_USER;
      component.tab = PACKAGE_TABS.INQUIRY;
      component.keyPress({ key: 'Enter' } as KeyboardEvent);
      expect(component.history).toBeUndefined();
      testGetDetails();
    });

    it('should get history if on history tab', () => {
      component.history = {
        manifestHistory: [],
        addressValidationHistory: [],
        intercept: [],
        delivery: [],
        pickup: [],
        exception: [],
        buildingScan: [],
        handoverScan: [],
        packageForecast: [],
      };
      component.details = {
        originDetails: [],
        destDetails: [],
        accessorials: [],
        hazmatAccessorials: [],
        latestTracknum: [],
      };
      component.searchQuery = 'abc';
      component.currentUser = MOCK_USER;
      component.tab = PACKAGE_TABS.HISTORY;
      component.keyPress({ key: 'Enter' } as KeyboardEvent);
      expect(component.details).toBeUndefined();
      testGetHistory();
    });

    it('should prevent unacceptable characters if not pressed enter', () => {
      component.keyPress({ key: 'A' } as KeyboardEvent);
      expect(commonUtilSpy.preventSpecialCharacters).toHaveBeenCalledWith(
        { key: 'A' } as KeyboardEvent,
        SpecialCharacters.ALPHABET_NUMBER_NO_SPACE,
      );
    });
  });
});
