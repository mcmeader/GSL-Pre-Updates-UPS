// import { provideHttpClientTesting } from '@angular/common/http/testing';
// import { ComponentFixture, TestBed } from '@angular/core/testing';
// import { of } from 'rxjs';
// import { LocationProfile } from 'src/app/core/models/admin';
// import { LocationService } from 'src/app/core/services/admin/location.service';
// import { mockLocationProfile } from 'src/app/core/services/admin/location.service.spec';
// import {
//   ALL_GROUP_DATA,
//   ASSIGNED_GROUP_DATA,
// } from '../location-profile.constants';
// import { GroupComponent } from './group.component';
// import {
//   provideHttpClient,
//   withInterceptorsFromDi,
// } from '@angular/common/http';
// describe('GroupComponent', () => {
//   let component: GroupComponent;
//   let fixture: ComponentFixture<GroupComponent>;
//   let locationServiceSpy: jasmine.SpyObj<LocationService>;
//   beforeEach(async () => {
//     await TestBed.configureTestingModule({
//       declarations: [GroupComponent],
//       imports: [],
//       providers: [
//         {
//           provide: LocationService,
//           useValue: jasmine.createSpyObj(LocationService, [
//             'updateLocation',
//             'getLocationGroups',
//             'setProfileState$',
//           ]),
//         },
//         provideHttpClient(withInterceptorsFromDi()),
//         provideHttpClientTesting(),
//       ],
//     }).compileComponents();
//     fixture = TestBed.createComponent(GroupComponent);
//     component = fixture.componentInstance;
//     locationServiceSpy = TestBed.inject(
//       LocationService,
//     ) as jasmine.SpyObj<LocationService>;
//     locationServiceSpy.getLocationGroups.and.returnValue(
//       of({
//         code: 200,
//         status: 'Success',
//         response: { ...mockLocationProfile, locationGroups: ALL_GROUP_DATA },
//       }),
//     );
//     locationServiceSpy.updateLocation.and.returnValue(
//       of({
//         code: 200,
//         status: 'Success',
//         response: mockLocationProfile,
//       }),
//     );
//     fixture.detectChanges();
//   });
//   it('should create', () => {
//     expect(component).toBeTruthy();
//   });
//   describe('onSubmit', () => {
//     it('should add items to all group and remove from assigned group and sort them', () => {
//       const values = [ASSIGNED_GROUP_DATA[0], ASSIGNED_GROUP_DATA[1]];
//       const expectedAllValues = [
//         ASSIGNED_GROUP_DATA[0],
//         ASSIGNED_GROUP_DATA[1],
//         ...ALL_GROUP_DATA,
//       ]
//         .sort((a, b) => a.code.localeCompare(b.code))
//         .reverse();
//       component.onSubmit(values, true);
//       expect(component.allGroups).toEqual(expectedAllValues);
//     });
//     it('should add items to assigned group and remove from all group and sort them', () => {
//       const values = [ALL_GROUP_DATA[0], ALL_GROUP_DATA[1]];
//       const expectedAvailableValues = ALL_GROUP_DATA.slice(
//         2,
//         ALL_GROUP_DATA.length,
//       )
//         .sort((a, b) => a.code.localeCompare(b.code))
//         .reverse();
//       component.onSubmit(values, false);
//       expect(component.allGroups).toEqual(expectedAvailableValues);
//     });
//   });
//   describe('handleFormClick', () => {
//     it('should enable all group list and disable assigned group list on correct click', () => {
//       component.disableAssignedGroup = false;
//       component.disableAllGroup = true;
//       component.handleFormClick(false);
//       expect(component.disableAssignedGroup).toBeTrue();
//       expect(component.disableAllGroup).toBeFalse();
//     });
//     it('should enable assigned group list and disable all group list on correct click', () => {
//       component.disableAssignedGroup = true;
//       component.disableAllGroup = false;
//       component.handleFormClick(true);
//       expect(component.disableAssignedGroup).toBeFalse();
//       expect(component.disableAllGroup).toBeTrue();
//     });
//   });
//   describe('submitAssignedGroups', () => {
//     it('should get form data when submitAssignedGroups is called', () => {
//       const spy = spyOn(component, 'getAssignedGroups');
//       component.ngOnInit();
//       component.submitAssignedGroups();
//       fixture.detectChanges();
//       expect(spy).toHaveBeenCalled();
//     });
//   });
//   describe('resetGroups', () => {
//     it('should reset location form', () => {
//       component.locationItem = {} as LocationProfile;
//       component.resetGroups();
//       expect(locationServiceSpy.updateLocation).toHaveBeenCalled();
//     });
//   });
// });
