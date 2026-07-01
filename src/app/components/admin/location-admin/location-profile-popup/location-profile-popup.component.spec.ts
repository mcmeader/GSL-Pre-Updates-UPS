import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { IonSegmentCustomEvent, SegmentChangeEventDetail } from '@ionic/core';
import { of } from 'rxjs';
import { MOCK_LOCATION_PROFILE } from 'src/app/components/shared/mock-api-return-values.constants';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { LocationProfilePopupComponent } from './location-profile-popup.component';
import {
  ProfileBundle,
  SwitchTabData,
  TABS,
} from './location-profile.constants';

describe('LocationProfilePopupComponent', () => {
  let component: LocationProfilePopupComponent;
  let fixture: ComponentFixture<LocationProfilePopupComponent>;
  let locationSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationProfilePopupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MAT_DIALOG_DATA,
          useValue: {},
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getProfileState$',
            'setProfileState$',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, ['openWarningModal']),
        },
        {
          provide: MatDialogRef,
          useValue: jasmine.createSpyObj(MatDialogRef, ['close']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocationProfilePopupComponent);
    component = fixture.componentInstance;
    component.data = {
      profile: MOCK_LOCATION_PROFILE,
      edit: false,
    } as ProfileBundle;
    locationSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationSpy.getProfileState$.and.returnValue(of());
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('change tab', () => {
    component.onSubmitClicked({ data: {}, tab: TABS.ADDRESS } as SwitchTabData);
    expect(component.currentTab).toBe(TABS.ADDRESS);
  });

  describe('close', () => {});

  describe('onFormChange', () => {
    it('should check form status', () => {
      component.onFormChange(true);
      expect(component.formDirty).toBeTrue();
    });
  });

  describe('onTabSelected', () => {
    it('should check current tab', () => {
      component.data = {
        edit: true,
        profile: {},
      } as ProfileBundle;
      component.formDirty = false;
      component.onTabSelected({
        detail: { value: TABS.GROUP },
      } as unknown as IonSegmentCustomEvent<SegmentChangeEventDetail>);
      expect(component.currentTab).toBe(TABS.GROUP);
    });
  });
});
