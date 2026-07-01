import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import type { GetLinkedSitesByGroup } from '@models/admin/location-admin.model';
import { LocationService } from '@services/admin/location/location.service';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import { LocationGroupComponent } from './location-group.component';
import type { LocationGroupTableData } from './location-group.constants';
import {
  ColumnText,
  EXCEL_COLUMNS,
  EXCEL_FILE_NAME,
} from './location-group.constants';

describe('LocationGroupComponent', () => {
  let component: LocationGroupComponent;
  let fixture: ComponentFixture<LocationGroupComponent>;
  let matDialogSpy: MockedObject<MatDialog>;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let locationServiceSpy: MockedObject<LocationService>;

  const mockFilteredData: LocationGroupTableData[] = [
    {
      group: '1',
      description: '1',
      // noOfSites: 1,
      checked: true,
      linkedSites: [],
      code: '1',
      name: '1',
      id: 1,
      version: 0,
      siteCount: 1,
    },
    {
      group: '2',
      description: '2',
      // noOfSites: 2,
      checked: true,
      linkedSites: [],
      code: '2',
      name: '2',
      id: 2,
      version: 0,
      siteCount: 1,
    },
  ];

  const mockLinkedSite: GetLinkedSitesByGroup = {
    code: 200,
    status: 'OK',
    response: {
      linkedSitesPerGroup: [
        {
          id: 1,
          code: '1',
          name: '1',
          slic: '1',
        },
      ],
    },
  };

  const expectedNewData: LocationGroupTableData = {
    group: '1',
    description: '1',
    // noOfSites: 1,
    checked: true,
    linkedSites: [
      {
        id: 1,
        code: '1',
        name: '1',
        slic: '1',
      },
    ],
    code: '1',
    name: '1',
    id: 1,
    version: 0,
    siteCount: 1,
  };

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      schemas: [CUSTOM_ELEMENTS_SCHEMA],
      imports: [MatSort, LocationGroupComponent],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'resetCheckBoxes',
            'resetTextFields',
            'filterOptions',
            'filterColumnOnSelect',
            'updateLoadingModal',
            'createTableColumn',
            'searchFilter',
            'clearAllFilters',
            'createFilter',
            'exportExcel',
            'updateLoadingModal',
            'lockUpdateLoadingModal',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationGroups',
            'getLinkedSitesByGroup',
          ]),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocationGroupComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    matDialogSpy.open.mockReturnValue({
      afterClosed: () =>
        of({
          saved: true,
          data: [
            {
              group: 'GROUP45678',
              description: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ45678',
              noOfSites: 1,
            },
          ],
        }),
    } as MatDialogRef<typeof component>);
    locationServiceSpy.getLocationGroups.mockReturnValue(of());
    locationServiceSpy.getLinkedSitesByGroup.mockReturnValue(
      of(mockLinkedSite),
    );

    component.groupData = {
      itemId: 'test group',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.noOfSiteData = {
      itemId: 'test sites',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.descriptionData = {
      itemId: 'test description',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  it('should init data', () => {
    component.ngOnInit();
    expect(component.dataSource.sort).not.toBeNull();
  });
  describe('search', () => {
    const event = {
      target: {
        value: '',
      },
    };
    it('should search the field for the given column type group', () => {
      event.target.value = 'GROUP12345';
      component.search();
    });
    it('should search the field for the given column type description', () => {
      event.target.value = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ12345';
      component.search();
    });
  });
  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.descriptionData.formControl.value).toBe('');
      expect(component.groupData.formControl.value).toBe('');
    });
  });
  describe('getLocationGroup', () => {
    it('should get location group data', () => {
      component.locationGroups = [];
      component.getLocationGroup();
      expect(component.originalLocationGroupTable.length).toBe(4);
    });
  });

  describe('exportExcel', () => {
    it('should call getLinkedSitesByGroup once for each location group shown and then call export excel ', () => {
      component.dataSource.filteredData = mockFilteredData;
      locationServiceSpy.getLinkedSitesByGroup.mockReturnValue(
        of(mockLinkedSite),
      );

      commonUtilSpy.updateLoadingModal.mockClear();

      const expectedData = [
        {
          [ColumnText.GROUP]: mockFilteredData[0].code,
          [ColumnText.DESCRIPTION_COL]: mockFilteredData[0].name,
          [ColumnText.LINKED_SITES]:
            mockLinkedSite.response.linkedSitesPerGroup[0].name,
          [ColumnText.SLIC]:
            mockLinkedSite.response.linkedSitesPerGroup[0].slic,
        },
        {
          [ColumnText.GROUP]: mockFilteredData[1].code,
          [ColumnText.DESCRIPTION_COL]: mockFilteredData[1].name,
          [ColumnText.LINKED_SITES]:
            mockLinkedSite.response.linkedSitesPerGroup[0].name,
          [ColumnText.SLIC]:
            mockLinkedSite.response.linkedSitesPerGroup[0].slic,
        },
      ];
      component.exportExcel();
      expect(commonUtilSpy.exportExcel).toHaveBeenCalledWith(
        EXCEL_COLUMNS,
        EXCEL_FILE_NAME,
        expectedData,
        ['action', 'version', 'checked', 'id'],
      );
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(false);
      expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledTimes(2);
    });
  });

  describe('addGroup', () => {
    it('should open a add group dialog', () => {
      component.addGroup();
      expect(matDialogSpy.open).toHaveBeenCalled();
    });
  });

  describe('getLinkedSite', () => {
    it('should get linked site group data', () => {
      locationServiceSpy.getLinkedSitesByGroup.mockReturnValue(
        of(mockLinkedSite),
      );
      component.getLinkedSite(mockFilteredData[0], 0);
      expect(component.selectedGroup).toEqual({
        ...mockFilteredData[0],
        linkedSites: mockLinkedSite.response.linkedSitesPerGroup,
      });
    });
    it('should call get linked site and successfully update selected group when succeeds', () => {
      locationServiceSpy.getLinkedSitesByGroup.mockReturnValue(
        of(mockLinkedSite),
      );
      component.getLinkedSite(mockFilteredData[0], 0);
      expect(component.selectedGroup).toEqual(expectedNewData);
    });
  });
});
