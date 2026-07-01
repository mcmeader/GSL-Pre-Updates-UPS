import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  GROUP_WARNING_MODAL,
  LocationGroupTableData,
} from '../location-group.constants';
import { LinkedSitesComponent } from './linked-sites.component';

import { UserService } from 'src/app/core/services/admin/user/user.service';

describe('LinkedSitesComponent', () => {
  let component: LinkedSitesComponent;
  let fixture: ComponentFixture<LinkedSitesComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  const mockGroupData: LocationGroupTableData = {
    id: 1,
    selectedIndex: 0,
    group: 'Test',
    linkedSites: [
      {
        slic: '1',
        code: '1',
        id: 1,
        name: 'Test',
      },
    ],
    checked: false,
    code: '1',
    name: '1',
    version: 0,
    description: '1',
    // noOfSites: 1,
    siteCount: 1,
  };
  const mockLocationProfile = MOCK_LOCATION_PROFILE;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let serviceProviderSpy: jasmine.SpyObj<RuntimeServiceProvider>;
  let userServiceSpy: jasmine.SpyObj<UserService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LinkedSitesComponent],
      imports: [],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'createTableColumn',
            'createFilter',
            'updateLoadingModal',
            'clearAllFilters',
            'searchFilter',
            'updateBannerType',
            'openWarningModal',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationProfile',
            'getLocationGroups',
            'updateLocationGroup',
            'deleteLocationGroup',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: RuntimeServiceProvider,
          useValue: jasmine.createSpyObj(RuntimeServiceProvider, [
            'getService',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LinkedSitesComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;

    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as jasmine.SpyObj<RuntimeServiceProvider>;
    serviceProviderSpy.getService.and.returnValue(of(userServiceSpy));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getLocationProfile.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: mockLocationProfile,
      }),
    );
    locationServiceSpy.getLocationGroups.and.returnValue(of());
    locationServiceSpy.updateLocationGroup.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: 'test',
      }),
    );
    locationServiceSpy.deleteLocationGroup.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: 'test',
      }),
    );

    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => {
        return of({ button: BUTTON_CLICK.ACCEPT });
      },
    } as MatDialogRef<WarningModalComponent, unknown>);

    component.group = mockGroupData;

    component.sitesData = {
      itemId: 'test sites',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.slicData = {
      itemId: 'test slic',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should call ngOnChanges and check dataSource', () => {
    const mockData = {
      group: {
        previousValue: [],
        firstChange: false,
        currentValue: mockGroupData,
        isFirstChange: () => false,
      },
    };
    component.ngOnChanges(mockData);
    expect(component.dataSource.data[0]).toEqual(mockGroupData);
  });
  it('should call onTextChanges and check isTextChanged', () => {
    component.dataSource.data = [mockGroupData];
    component.onCodeChange('group');
    expect(component.isTextChanged).toBeTrue();
  });
  it('should call clearText and clear text', () => {
    component.dataSource.data = [mockGroupData];
    component.clearText('group', 0);
    expect(component.dataSource.data[0]['group']).toBe('');
  });
  it('should call save and close edit mode', () => {
    component.group = mockGroupData;
    component.save(mockGroupData);
    expect(component.isEditMode).toBeFalse();
  });
  it('should call save and back to read only mode', () => {
    component.group = mockGroupData;

    component.save(mockGroupData);
    expect(component.isEditMode).toBeFalse();
  });
  it('should call refresh and back to read only mode', () => {
    component.group = mockGroupData;
    component.refresh();
    expect(component.isEditMode).toBeFalse();
    expect(component.dataSource.data[0]).toEqual(mockGroupData);
  });
  describe('onDelete', () => {
    it('should open a confirm dialog', () => {
      component.onDelete('GROUP23456', 0);
      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: GROUP_WARNING_MODAL.HEADER,
        body: GROUP_WARNING_MODAL.BODY,
        extraText: 'GROUP23456',
      });
    });
  });
  describe('locationProfile', () => {
    it('should open a location profile dailog', () => {
      component.locationProfile({
        group: 'Test',
        description: 'Test',
        // noOfSites: 0,
        checked: false,
        linkedSites: [],
        selectedIndex: 0,
        code: 'TEST',
        name: 'Location Test',
        id: 123,
        version: 0,
        siteCount: 1,
      });
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.sitesData.formControl.value).toBe('');
      expect(component.slicData.formControl.value).toBe('');
    });
  });
  describe('search', () => {
    it('should call common utils searchFilter with correct values', () => {
      component.search();
      expect(commonUtilSpy.searchFilter).toHaveBeenCalledWith(
        [component.sitesData, component.slicData],
        component.linkedSiteDataSource,
      );
    });
  });
  describe('save', () => {
    it('should show success banner on successful save of data', () => {
      const testGroup = {
        id: '1',
        version: 0,
        code: 'testCode',
        name: 'testName',
      } as unknown as LocationGroupTableData;
      component.group = testGroup;
      component.isEditMode;

      component.save(testGroup);
      expect(locationServiceSpy.updateLocationGroup).toHaveBeenCalledWith(
        testGroup.code,
        testGroup,
      );
      expect(component.isEditMode).toBeFalse();
    });
  });
});
