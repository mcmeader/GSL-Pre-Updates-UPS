import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatMenuModule } from '@angular/material/menu';
import { Router } from '@angular/router';
import { of, Subject } from 'rxjs';

import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthenticationService } from 'src/app/core/auth/authentication/authentication.service';
import { SpecialCharacters, UserRoles } from 'src/app/core/enums';
import {
  GetPackageHistoryBody,
  GetPackageInquiryBody,
} from 'src/app/core/models/package-tracking.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { DataService } from 'src/app/core/services/data/data.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  MOCK_LINKED_SITES,
  MOCK_LOCATION_GROUPS,
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '../shared/mock-api-return-values.constants';
import { TopNavComponent } from './top-nav.component';

describe('TopNavComponent', () => {
  let component: TopNavComponent;
  let fixture: ComponentFixture<TopNavComponent>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  let dataServiceSpy: jasmine.SpyObj<DataService>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let routeSpy: jasmine.SpyObj<Router>;

  const mockPackageHistory: GetPackageHistoryBody = {
    response: {
      packageHistoryEvents: [
        {
          manifestHistory: [
            {
              dateTimestamp: '2023-12-28 21:44:21',
              eventDescription: 'Scan to Car',
              source: 'CAS',
              userID: 'PAVAN',
              routeID: '001',
              dfu: 'N',
              rsLabel: 'N',
              commitTime: 'N/A',
              updatedCommitTime: 'N/A',
              eventCreated: '2023-12-28 20:21:20',
              eventStored: '2023-12-28 21:44:21',
              intercept: 'N',
              duplicate: 'N',
              removal: 'N',
            },
            {
              dateTimestamp: '2023-12-28 21:43:30',
              eventDescription: 'Scan to Car',
              source: 'CAS',
              userID: 'PAVAN',
              routeID: '001',
              dfu: 'N',
              rsLabel: 'N',
              commitTime: 'N/A',
              updatedCommitTime: 'N/A',
              eventCreated: '2023-12-28 20:19:13',
              eventStored: '2023-12-28 21:43:30',
              intercept: 'N',
              duplicate: 'N',
              removal: 'N',
            },
          ],
          addressValidationHistory: [
            {
              dateTimestamp: '2023-12-28 20:43:18',
              eventDescription: 'Address Correction',
              source: 'AMS',
              userID: 'PAVAN',
              originalAddress: 'null nullnullnullnull',
              correctedAddress: 'TESTnullnullnull64807',
              valid: 'Y',
              latLong: 'null-null',
              eventCreated: '2023-12-28 20:43:18',
              pinDrop: 'N',
              correctedValid: 'Y',
              correctedLatLong: '49.898409000000001-8.8387290000000007',
            },
          ],
          intercept: [],
          delivery: [],
          pickup: [],
          exception: [],
          buildingScan: [],
          handoverScan: [],
          packageForecast: [],
        },
      ],
    },
  };

  const configState$ = new Subject<string>();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [TopNavComponent],
      imports: [MatMenuModule],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: DataService,
          useValue: jasmine.createSpyObj(DataService, [
            'getPackageDetailsById',
            'getPackageHistory',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'updateBannerType',
            'updateLoadingModal',
            'lockUpdateLoadingModal',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, [
            'getCurrentUser$',
            'editUser',
            'setCurrentUser$',
            'getUser',
          ]),
        },
        {
          provide: AuthenticationService,
          useValue: jasmine.createSpyObj(AuthenticationService, [
            'allowDrawerToggle',
            'isDrawerOpen$',
          ]),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationGroups',
            'getLinkedSitesByGroup',
            'getCurrentLocation$',
            'setCurrentLocation$',
            'getLocationProfile',
          ]),
        },
        {
          provide: Router,
          useValue: jasmine.createSpyObj(Router, [
            'url',
            'navigateByUrl',
            'navigate',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TopNavComponent);
    component = fixture.componentInstance;
    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of({}),
      afterOpened: () => of({ onExit: false }) as unknown,
    } as MatDialogRef<typeof component>);
    dataServiceSpy = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
    dataServiceSpy.getPackageDetailsById.and.returnValue(
      of([
        {
          originDetails: {},
          history: {},
          followUp: {},
        },
      ] as unknown as GetPackageInquiryBody),
    );
    dataServiceSpy.getPackageHistory.and.returnValue(of(mockPackageHistory));
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    userServiceSpy.editUser.and.returnValue(
      of({
        code: 200,
        status: '',
        response: { user: MOCK_USER },
      }),
    );
    userServiceSpy.getUser.and.returnValue(
      of({
        code: 200,
        status: '',
        response: { user: MOCK_USER },
      }),
    );
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({ location: MOCK_LOCATION_PROFILE, groupCode: 'IDOODO' }),
    );
    locationServiceSpy.getLinkedSitesByGroup.and.returnValue(
      of(MOCK_LINKED_SITES),
    );
    locationServiceSpy.getLocationGroups.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          locationGroups: MOCK_LOCATION_GROUPS,
        },
      }),
    );
    locationServiceSpy.getLocationProfile.and.returnValue(
      of({ code: 200, status: 'OK', response: MOCK_LOCATION_PROFILE }),
    );
    routeSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    routeSpy.navigateByUrl.and.resolveTo(true);

    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    component.currentUser = MOCK_USER;
    component.currentLocation = {
      groupCode: 'TEST',
      location: MOCK_LOCATION_PROFILE,
    };
    fixture.detectChanges();
  });

  afterEach(() => {
    configState$.complete();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('showSiteControls', () => {
    it('returns false when code is empty', () => {
      component.currentUser = { roleName: UserRoles.ADMIN } as any;
      expect(component.showSiteControls('')).toBeFalse();
    });

    it('returns true when valid code and user is ADMIN', () => {
      component.currentUser = { roleName: UserRoles.ADMIN } as any;
      expect(component.showSiteControls('SOME_CODE')).toBeTrue();
    });

    it('returns false when valid code but user not ADMIN', () => {
      component.currentUser = { roleName: 'SOME_ROLE' } as any;
      expect(component.showSiteControls('CODE')).toBeFalse();
    });
  });

  describe('pressKey', () => {
    it('Enter key with empty searchQuery should not call dataService', () => {
      component.searchQuery = '';
      const evt = new KeyboardEvent('keydown', { key: 'Enter' });
      component.currentUser = { location: 'LOC1' } as any;
      component.pressKey(evt);

      expect(dataServiceSpy.getPackageDetailsById).not.toHaveBeenCalled();
    });

    it('Enter key with searchQuery should call dataService and open package dialog', (done) => {
      component.searchQuery = 'abc123';
      component.currentUser = { location: 'LOC1' } as any;

      const mockPackage = {
        response: {
          packageInquiry: [
            {
              originDetails: {},
              destDetails: {},
              accessorials: {},
              hazmatAccessorials: {},
            },
          ],
        },
      };
      dataServiceSpy.getPackageDetailsById.and.returnValue(
        of(mockPackage as any),
      );

      const fakeDialogRef = {
        afterOpened: () => of(true),
      } as any;
      dialogSpy.open.and.returnValue(fakeDialogRef);

      component.openPackageTrackingPopup =
        component.openPackageTrackingPopup.bind(component); // ensure context
      component.pressKey(new KeyboardEvent('keydown', { key: 'Enter' }));

      setTimeout(() => {
        expect(dataServiceSpy.getPackageDetailsById).toHaveBeenCalledWith(
          'ABC123',
          'LOC1',
        );
        expect(dialogSpy.open).toHaveBeenCalled();
        expect(commonUtilsSpy.updateLoadingModal).toHaveBeenCalledWith(false);

        expect(component.searchQuery).toBe('');
        done();
      }, 0);
    });

    it('non-Enter key should call CommonUtils.preventSpecialCharacters', () => {
      const evt = new KeyboardEvent('keydown', { key: 'a' });
      const preventSpy = commonUtilsSpy.preventSpecialCharacters;
      component.pressKey(evt);
      expect(preventSpy).toHaveBeenCalledWith(
        evt,
        SpecialCharacters.ALPHABET_NUMBER_NO_SPACE,
      );
    });
  });
});
