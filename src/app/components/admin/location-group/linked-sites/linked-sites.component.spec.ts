import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { LocationService } from '@services/admin/location/location.service';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from '@shared/mock-api-return-values.constants';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import type { LocationGroupTableData } from '../location-group.constants';
import { GROUP_WARNING_MODAL } from '../location-group.constants';
import { LinkedSitesComponent } from './linked-sites.component';

import { UserService } from '@services/admin/user/user.service';
import { BUTTON_CLICK } from '@shared/modal/generic/exit-modal/exit-modal.constants';
import type { WarningModalComponent } from '@shared/modal/generic/warning-modal/warning-modal.component';

describe('LinkedSitesComponent', () => {
  let component: LinkedSitesComponent;
  let fixture: ComponentFixture<LinkedSitesComponent>;
  let matDialogSpy: MockedObject<MatDialog>;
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
  let commonUtilSpy: MockedObject<CommonUtils>;
  let locationServiceSpy: MockedObject<LocationService>;
  let serviceProviderSpy: MockedObject<RuntimeServiceProvider>;
  let userServiceSpy: MockedObject<UserService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [LinkedSitesComponent],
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
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    userServiceSpy = TestBed.inject(UserService) as MockedObject<UserService>;

    userServiceSpy.getCurrentUser$.mockReturnValue(of(MOCK_USER));
    serviceProviderSpy = TestBed.inject(
      RuntimeServiceProvider,
    ) as MockedObject<RuntimeServiceProvider>;
    serviceProviderSpy.getService.mockReturnValue(of(userServiceSpy));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    locationServiceSpy.getLocationProfile.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: mockLocationProfile,
      }),
    );
    locationServiceSpy.getLocationGroups.mockReturnValue(of());
    locationServiceSpy.updateLocationGroup.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: 'test',
      }),
    );
    locationServiceSpy.deleteLocationGroup.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: 'test',
      }),
    );

    commonUtilSpy.openWarningModal.mockReturnValue({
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
    expect(component.isTextChanged).toBe(true);
  });
  it('should call clearText and clear text', () => {
    component.dataSource.data = [mockGroupData];
    component.clearText('group', 0);
    expect(component.dataSource.data[0]['group']).toBe('');
  });
  it('should call save and close edit mode', () => {
    component.group = mockGroupData;
    component.save(mockGroupData);
    expect(component.isEditMode).toBe(false);
  });
  it('should call save and back to read only mode', () => {
    component.group = mockGroupData;

    component.save(mockGroupData);
    expect(component.isEditMode).toBe(false);
  });
  it('should call refresh and back to read only mode', () => {
    component.group = mockGroupData;
    component.refresh();
    expect(component.isEditMode).toBe(false);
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
      expect(component.isEditMode).toBe(false);
    });
  });
});
