// import { ComponentFixture, TestBed } from '@angular/core/testing';

// import {
//   provideHttpClient,
//   withInterceptorsFromDi,
// } from '@angular/common/http';
// import { provideHttpClientTesting } from '@angular/common/http/testing';
// import { MatDialog, MatDialogRef } from '@angular/material/dialog';
// import { MatMenuModule } from '@angular/material/menu';
// import { Router } from '@angular/router';
// import { of } from 'rxjs';
// import {
//   MOCK_GET_USER,
//   MOCK_LINKED_SITES,
//   MOCK_LOCATION_GROUPS,
//   MOCK_LOCATION_PROFILE,
//   MOCK_USER,
// } from 'src/app/components/shared/mock-api-return-values.constants';
// import { UserRoles } from 'src/app/core/enums';
// import {
//   GetPackageHistoryBody,
//   GetPackageInquiryBody,
//   PackageHistory,
//   PackageInquiry,
// } from 'src/app/core/models/package-tracking.model';
// import { LocationService } from 'src/app/core/services/admin/location.service';
// import { DataService } from 'src/app/core/services/data/data.service';
// import { UserService } from 'src/app/core/services/user/user.service';
// import { CommonUtils } from 'src/app/core/utils/common/common.utils';
// import { ProfileModalComponent } from '../shared/modal/profile-modal/profile-modal.component';
// import { FORM_STATUS } from '../shared/modal/profile-modal/profile-modal.constants';
// import { TopNavComponent } from './top-nav.component';

// describe('TopNavComponent', () => {
//   let component: TopNavComponent;
//   let fixture: ComponentFixture<TopNavComponent>;
//   let dialogSpy: jasmine.SpyObj<MatDialog>;
//   let dataUtilsSpy: jasmine.SpyObj<DataService>;
//   let userServiceSpy: jasmine.SpyObj<UserService>;
//   let locationServiceSpy: jasmine.SpyObj<LocationService>;
//   let routeSpy: jasmine.SpyObj<Router>;

//   const mockPackageData: GetPackageInquiryBody = {
//     response: {
//       packageInquiry: [
//         {
//           trackingID: '1Z01E9E16720647807',
//           originDetails: [],
//           destDetails: [],
//           accessorials: [],
//           hazmatAccessorials: [],
//           history: [
//             {
//               dateTime: 'Feb 28, 2023 at 14:46:43',
//               source: 'CAS',
//               event: 'Delivery Status',
//               userId: 'ABC1ABC',
//               deliveryAddress:
//                 'ANDREW WONG 488 HEADWATERS LANE,BOWEN ISLAND BOWEN ISLAND V0N1G2',
//               routeId: 'C12',
//               stopTime: 'FEB 28, 2023 at 14:46:43',
//               deliveryState: 'EXCEPTION',
//               reason: 'EMERGENCY',
//             },
//             {
//               dateTime: 'Feb 28, 2023 at 14:46:43',
//               source: 'CAS',
//               event: 'Scan to Car',
//               userId: 'ABC1ABC',
//               routeId: 'C12',
//               commitTime: '23:30:00',
//               updatedCommitTime: 'N/A',
//               eventCreated: 'Feb 27 2023 at 06:12:53',
//               eventStored: 'Feb 27 2023 at 06:12:54',
//               intercept: 'N',
//               duplicate: 'N',
//               removal: 'N',
//             },
//             {
//               dateTime: 'Feb 28, 2023 at 14:46:43',
//               source: 'GIO',
//               event: 'pld data movement',
//               userId: 'ABC1ABC',
//               deliveryAddress:
//                 'ANDREW WONG 488 HEADWATERS LANE,BOWEN ISLAND BOWEN ISLAND V0N1G2',
//               preferAddress: 'N/A',
//               insertTime: '2023-02-15 10:53:39',
//               updateTime: '2023-02-24 06:08:34',
//               valid: 'N',
//               pdiActive: 'Y',
//               'latLong:': 'N',
//               adlEligible: 'N',
//             },
//             {
//               dateTime: 'Feb 15, 2023 at 10:53:39',
//               source: 'CAS',
//               event: 'Scheduled delivery date',
//               userId: 'ABC1ABC',
//               insertTime: '2023-02-15 10:53:39',
//               updateTime: '2023-02-24 06:08:34',
//               scheduledDeliveryDate: '2023-02-23',
//             },
//           ],
//           followUp: {
//             address:
//               'ANDREW WONG 488 HEADWATERS LANE,BOWEN ISLAND BOWEN ISLAND V0N1G2',
//           },
//         },
//       ],
//     },
//   };

//   const mockPackageHistory: GetPackageHistoryBody = {
//     response: {
//       packageHistoryEvents: [
//         {
//           manifestHistory: [
//             {
//               dateTimestamp: '2023-12-28 21:44:21',
//               eventDescription: 'Scan to Car',
//               source: 'CAS',
//               userID: 'PAVAN',
//               routeID: '001',
//               dfu: 'N',
//               rsLabel: 'N',
//               commitTime: 'N/A',
//               updatedCommitTime: 'N/A',
//               eventCreated: '2023-12-28 20:21:20',
//               eventStored: '2023-12-28 21:44:21',
//               intercept: 'N',
//               duplicate: 'N',
//               removal: 'N',
//             },
//             {
//               dateTimestamp: '2023-12-28 21:43:30',
//               eventDescription: 'Scan to Car',
//               source: 'CAS',
//               userID: 'PAVAN',
//               routeID: '001',
//               dfu: 'N',
//               rsLabel: 'N',
//               commitTime: 'N/A',
//               updatedCommitTime: 'N/A',
//               eventCreated: '2023-12-28 20:19:13',
//               eventStored: '2023-12-28 21:43:30',
//               intercept: 'N',
//               duplicate: 'N',
//               removal: 'N',
//             },
//           ],
//           addressValidationHistory: [
//             {
//               dateTimestamp: '2023-12-28 20:43:18',
//               eventDescription: 'Address Correction',
//               source: 'AMS',
//               userID: 'PAVAN',
//               originalAddress: 'null nullnullnullnull',
//               correctedAddress: 'TESTnullnullnull64807',
//               valid: 'Y',
//               latLong: 'null-null',
//               eventCreated: '2023-12-28 20:43:18',
//               pinDrop: 'N',
//               correctedValid: 'Y',
//               correctedLatLong: '49.898409000000001-8.8387290000000007',
//             },
//           ],
//           intercept: [],
//           delivery: [],
//           pickup: [],
//           exception: [],
//           buildingScan: [],
//           handoverScan: [],
//           packageForecast: [],
//         },
//       ],
//     },
//   };

//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [TopNavComponent],
//       imports: [MatMenuModule],
//       providers: [
//         {
//           provide: DataService,
//           useValue: jasmine.createSpyObj(DataService, [
//             'getPackageDetailsById',
//             'getPackageHistory',
//           ]),
//         },
//         {
//           provide: CommonUtils,
//           useValue: jasmine.createSpyObj(CommonUtils, [
//             'preventSpecialCharacters',
//             'updateBannerType',
//             'updateLoadingModal',
//             'lockUpdateLoadingModal',
//           ]),
//         },
//         {
//           provide: MatDialog,
//           useValue: jasmine.createSpyObj(MatDialog, ['open']),
//         },
//         {
//           provide: UserService,
//           useValue: jasmine.createSpyObj(UserService, [
//             'getCurrentUser$',
//             'editUser',
//             'setCurrentUser$',
//             'getUser',
//           ]),
//         },
//         {
//           provide: LocationService,
//           useValue: jasmine.createSpyObj(LocationService, [
//             'getLocationGroups',
//             'getLinkedSitesByGroup',
//             'getCurrentLocation$',
//             'setCurrentLocation$',
//             'getLocationProfile',
//           ]),
//         },
//         {
//           provide: Router,
//           useValue: jasmine.createSpyObj(Router, [
//             'url',
//             'navigateByUrl',
//             'navigate',
//           ]),
//         },
//         provideHttpClient(withInterceptorsFromDi()),
//         provideHttpClientTesting(),
//       ],
//     }).compileComponents();
//     fixture = TestBed.createComponent(TopNavComponent);
//     component = fixture.componentInstance;
//     dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
//     dialogSpy.open.and.returnValue({
//       afterClosed: () => of({}),
//       afterOpened: () => of({}) as unknown,
//     } as MatDialogRef<typeof component>);
//     dataUtilsSpy = TestBed.inject(DataService) as jasmine.SpyObj<DataService>;
//     dataUtilsSpy.getPackageDetailsById.and.returnValue(
//       of([
//         {
//           originDetails: {},
//           history: {},
//           followUp: {},
//         },
//       ] as unknown as GetPackageInquiryBody),
//     );
//     dataUtilsSpy.getPackageHistory.and.returnValue(of(mockPackageHistory));
//     userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
//     userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
//     userServiceSpy.editUser.and.returnValue(of(MOCK_GET_USER));
//     userServiceSpy.getUser.and.returnValue(
//       of({ response: { user: MOCK_USER } }),
//     );
//     locationServiceSpy = TestBed.inject(
//       LocationService,
//     ) as jasmine.SpyObj<LocationService>;
//     locationServiceSpy.getCurrentLocation$.and.returnValue(
//       of({ location: MOCK_LOCATION_PROFILE, groupCode: 'IDOODO' }),
//     );
//     locationServiceSpy.getLinkedSitesByGroup.and.returnValue(
//       of(MOCK_LINKED_SITES),
//     );
//     locationServiceSpy.getLocationGroups.and.returnValue(
//       of({
//         code: 200,
//         status: 'OK',
//         response: {
//           locationGroups: MOCK_LOCATION_GROUPS,
//         },
//       }),
//     );
//     locationServiceSpy.getLocationProfile.and.returnValue(
//       of({ code: 200, status: 'OK', response: MOCK_LOCATION_PROFILE }),
//     );
//     routeSpy = TestBed.inject(Router) as jasmine.SpyObj<Router>;
//     routeSpy.navigateByUrl.and.resolveTo(true);
//     fixture.detectChanges();
//   });

//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });

//   describe('ngOnInit', () => {
//     it('should call get-current-user from user service', () => {
//       component.ngOnInit();
//       expect(userServiceSpy.getCurrentUser$).toHaveBeenCalled();
//     });
//   });

//   describe('search', () => {
//     it('should call search and check value return, not calling api', () => {
//       const event = {
//         target: {
//           value: 'test',
//         },
//       } as unknown as CustomEvent;
//       const spy = dataUtilsSpy.getPackageDetailsById;
//       component.search(event as unknown as CustomEvent);
//       expect(spy).toHaveBeenCalledTimes(0);
//     });

//     it('should call search, get result and open package tracking popup', () => {
//       dataUtilsSpy.getPackageDetailsById.and.returnValue(of(mockPackageData));
//       const event = {
//         target: {
//           value: '1Z01E9E16720647807',
//         },
//       } as unknown as CustomEvent;

//       const openPackageSpy = spyOn(component, 'openPackageTrackingPopup');
//       component.search(event as unknown as CustomEvent);

//       expect(dataUtilsSpy.getPackageDetailsById).toHaveBeenCalledWith(
//         '1Z01E9E16720647807',
//         MOCK_LOCATION_PROFILE.locationCode,
//       );
//       //Commenting out for now until implemented
//       // expect(dataUtilsSpy.setPackageHistory).toHaveBeenCalledWith({
//       //   history: mockPackageData.response.packageInquiry[0].history,
//       //   followUp: mockPackageData.response.packageInquiry[0].followUp,
//       // });
//       expect(openPackageSpy).toHaveBeenCalledWith(
//         mockPackageData.response.packageInquiry[0],
//         mockPackageHistory.response.packageHistoryEvents[0],
//       );
//     });

//     it('should call search, get result and open package tracking popup for different groupCode', () => {
//       locationServiceSpy.getCurrentLocation$.and.returnValue(
//         of({ location: MOCK_LOCATION_PROFILE, groupCode: 'IDOODO' }),
//       );

//       component.ngOnInit();
//       dataUtilsSpy.getPackageDetailsById.and.returnValue(of(mockPackageData));
//       const event = {
//         target: {
//           value: '1Z01E9E16720647807',
//         },
//       } as unknown as CustomEvent;

//       const openPackageSpy = spyOn(component, 'openPackageTrackingPopup');
//       component.search(event as unknown as CustomEvent);

//       expect(dataUtilsSpy.getPackageDetailsById).toHaveBeenCalledWith(
//         '1Z01E9E16720647807',
//         MOCK_LOCATION_PROFILE.locationCode,
//       );

//       expect(openPackageSpy).toHaveBeenCalledWith(
//         mockPackageData.response.packageInquiry[0],
//         mockPackageHistory.response.packageHistoryEvents[0],
//       );
//     });
//   });

//   describe('openPackageTrackingPopup', () => {
//     it('should open a PackageTrackingPopup with given data', () => {
//       const data = {
//         originDetails: [],
//         destDetails: [],
//         accessorials: [],
//         hazmatAccessorials: [],
//         trackingID: '',
//         history: {},
//         followUp: {},
//       };

//       const history = {
//         manifestHistory: [],
//         addressValidationHistory: [],
//         intercept: [],
//         delivery: [],
//         pickup: [],
//         exception: [],
//         buildingScan: [],
//         handoverScan: [],
//         packageForecast: [],
//       } as PackageHistory;
//       component.openPackageTrackingPopup(data, history);
//     });

//     it('should open a PackageTrackingPopup ', () => {
//       const data = {} as PackageInquiry;

//       const history = {} as PackageHistory;
//       component.openPackageTrackingPopup(data, history);
//       expect(dialogSpy.open).toHaveBeenCalled();
//     });
//   });

//   describe('goToProfile', () => {
//     it('should open a dialog when clicked on My Profile', () => {
//       component.currentUser = MOCK_USER;
//       component.gotoProfile();
//       expect(dialogSpy.open).toHaveBeenCalledWith(ProfileModalComponent, {
//         position: {
//           top: '13%',
//           left: '30%',
//         },
//         width: '760px',
//         disableClose: true,
//         data: { data: MOCK_USER, formStatus: FORM_STATUS.VIEW_EDIT },
//       });
//     });
//   });

//   describe('switchLocationGroup', () => {
//     it('should unsubscribe from all observables', () => {
//       const nextSpy = spyOn(component.destroy$, 'next');
//       const completeSpy = spyOn(component.destroy$, 'complete');
//       component.ngOnDestroy();
//       expect(nextSpy).toHaveBeenCalledTimes(1);
//       expect(completeSpy).toHaveBeenCalledTimes(1);
//     });
//   });

//   describe('switchLocation', () => {
//     it('should update user location group and emit if there is a current user', () => {
//       const nextSpy = spyOn(component.destroy$, 'next');
//       const completeSpy = spyOn(component.destroy$, 'complete');
//       component.ngOnDestroy();
//       expect(nextSpy).toHaveBeenCalledTimes(1);
//       expect(completeSpy).toHaveBeenCalledTimes(1);
//     });
//   });

//   describe('handleLocationChange', () => {
//     it('should handle location change event when location is valid', () => {
//       component.handleLocationChange(MOCK_LOCATION_PROFILE.locationCode);
//       expect(locationServiceSpy.getLinkedSitesByGroup).toHaveBeenCalled();
//     });

//     it('should handle location change event when location is invalid', () => {
//       component.handleLocationChange(MOCK_LOCATION_PROFILE.locationCode);
//       expect(locationServiceSpy.setCurrentLocation$).toHaveBeenCalled();
//     });
//   });

//   describe('showSiteControls', () => {
//     it('should show site controls for given code', () => {
//       const result = component.showSiteControls('PECHT');
//       expect(result).toBeTrue();
//     });

//     it('should not show site controls for an empty code', () => {
//       const result = component.showSiteControls('');
//       expect(result).toBeFalse();
//     });

//     it('should not show site controls for Non-admin role', () => {
//       component.currentUser.role = UserRoles.GROUP;
//       const result = component.showSiteControls('PECHT');
//       expect(result).toBeFalse();
//     });
//   });
// });
