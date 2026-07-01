import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import {
  MOCK_LOCATION_GROUPS,
  MOCK_LOCATION_PROFILE,
  MOCK_USER,
} from 'src/app/components/shared/mock-api-return-values.constants';
import { BUTTON_CLICK } from 'src/app/components/shared/modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';

import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  GROUP_WARNING_MODAL,
  LocationGroupTableData,
} from '../location-group.constants';
import { LinkedSitesComponent } from './linked-sites.component';

describe('LinkedSitesComponent', () => {
  let component: LinkedSitesComponent;
  let fixture: ComponentFixture<LinkedSitesComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let mockUserSpy: jasmine.SpyObj<UserService>;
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
    noOfSites: 1,
  };
  const mockLocationProfile = MOCK_LOCATION_PROFILE;
  const mockLocationGroups = MOCK_LOCATION_GROUPS;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LinkedSitesComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'createTableColumn',
            'createFilter',
            'clearAllFilters',
            'updateBannerType',
            'searchFilter',
            'preventSpecialCharacters',
            'openWarningModal',
          ]),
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
          useValue: jasmine.createSpyObj(MatDialog, ['getCurrentUser$']),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LinkedSitesComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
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
    locationServiceSpy.getLocationGroups.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: { locationGroups: mockLocationGroups },
      }),
    );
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

    component.dataSource = new MatTableDataSource([mockGroupData]);
    component.linkedSiteDataSource = new MatTableDataSource([
      { id: 1, code: '1', name: '1', slic: '1' },
    ]);

    mockUserSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    mockUserSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));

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
        noOfSites: 0,
        checked: false,
        linkedSites: [],
        selectedIndex: 0,
        code: 'TEST',
        name: 'Location Test',
        id: 123,
        version: 0,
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
    xit('should show success banner on successful save of data', () => {
      const testGroup = {
        id: '1',
        version: 0,
        code: 'testCode',
        name: 'testName',
      } as unknown as LocationGroupTableData;
      component.group = testGroup;

      component.save(testGroup);
      expect(locationServiceSpy.updateLocationGroup).toHaveBeenCalledWith(
        testGroup.code,
        testGroup,
      );
      expect(component.isEditMode).toBeFalse();
    });
  });
});
