import { NO_ERRORS_SCHEMA } from '@angular/core';
import {
  ComponentFixture,
  fakeAsync,
  TestBed,
  tick,
} from '@angular/core/testing';
import { MatDialog } from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_GROUPS,
  MOCK_LOCATION_PROFILE,
} from 'src/app/components/shared/mock-api-return-values.constants';

import { LocationGroup } from 'src/app/core/models/admin';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { mockLocationProfile } from 'src/app/core/services/admin/location/location.service.spec';
import { ErrorhandleService } from 'src/app/core/services/error-handling/error-handle/errorhandle.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { TABS } from '../location-profile.constants';
import { GroupComponent } from './group.component';

describe('GroupComponent', () => {
  let component: GroupComponent;
  let fixture: ComponentFixture<GroupComponent>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GroupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'updateLocation',
            'getLocationGroups',
            'setProfileState$',
          ]),
        },
        {
          provide: ErrorhandleService,
          useValue: jasmine.createSpyObj(ErrorhandleService, ['handleError']),
        },

        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(LocationService, ['updateBannerType']),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(LocationService, ['closeAll']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GroupComponent);
    component = fixture.componentInstance;

    component.locationItem = { ...MOCK_LOCATION_PROFILE };

    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;

    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getLocationGroups.and.returnValue(
      of({
        code: 200,
        status: 'Success',
        response: { locationGroups: MOCK_LOCATION_GROUPS },
      }),
    );

    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('ngOnInit', () => {
    it('ngOnInit should initialize groups and copy state', fakeAsync(() => {
      component.ngOnInit();

      tick();

      expect(locationServiceSpy.getLocationGroups).toHaveBeenCalled();
      expect(Object.keys(component.copyOfInitialState).length).toBeGreaterThan(
        0,
      );
    }));
  });

  describe('onSubmit', () => {
    it('onSubmit should emit changeTab when edit=false', () => {
      spyOn(component.changeTab, 'emit');

      component.edit = false;
      component.onSubmit();

      expect(component.changeTab.emit).toHaveBeenCalledWith({
        data: { profile: MOCK_LOCATION_PROFILE, edit: false },
        tab: TABS.CONFIGURATION,
      });
    });

    it('onSubmit should call updateLocation when edit=true', () => {
      component.edit = true;

      locationServiceSpy.updateLocation.and.returnValue(
        of({ code: 200, status: 'good', response: mockLocationProfile }),
      );

      component.onSubmit();

      expect(locationServiceSpy.updateLocation).toHaveBeenCalled();
      expect(commonUtilSpy.updateBannerType).toHaveBeenCalled();
      expect(matDialogSpy.closeAll).toHaveBeenCalled();
    });
  });

  describe('resetGroups', () => {
    it('resetGroups should reset assigned groups and call updateLocation', () => {
      locationServiceSpy.updateLocation.and.returnValue(
        of({ code: 200, status: 'test', response: mockLocationProfile }),
      );

      component.resetGroups();

      expect(locationServiceSpy.updateLocation).toHaveBeenCalled();
      expect(component.isGroupChanged).toBeFalse();
    });
  });

  describe('handleUpdateSubmit', () => {
    it('handleUpdateSubmit should update flags and emit status', () => {
      spyOn(component.formStatus, 'emit');
      component.handleUpdateSubmit(true);

      expect(component.isGroupChanged).toBeTrue();
      expect(component.formStatus.emit).toHaveBeenCalledWith(true);
    });
  });

  describe('handleUpdateAssignedValues', () => {
    it('handleUpdateAssignedValues should update location groups', () => {
      const testData = [
        { selected: true, data: MOCK_LOCATION_GROUPS[0] },
        { selected: false, data: MOCK_LOCATION_GROUPS[1] },
      ];

      component.handleUpdateAssignedValues(testData);

      expect(component.locationItem?.locationGroups?.length).toBe(1);
      expect(
        (component.locationItem?.locationGroups as LocationGroup[])[0],
      ).toEqual(MOCK_LOCATION_GROUPS[0]);
    });
  });

  describe('resetFormState', () => {
    it('resetFormState should update profile & internal state', () => {
      spyOn(component.formStatus, 'emit');

      component.resetFormState(mockLocationProfile);

      expect(component.locationItem).toEqual(mockLocationProfile);
      expect(locationServiceSpy.setProfileState$).toHaveBeenCalled();
      expect(component.formStatus.emit).toHaveBeenCalledWith(false);
    });
  });
});
