import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatSort } from '@angular/material/sort';
import { of } from 'rxjs';
import {
  GetLinkedSitesByGroup,
  LocationGroup,
} from 'src/app/core/models/admin';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { LocationGroupComponent } from './location-group.component';
import {
  ColumnText,
  EXCEL_COLUMNS,
  EXCEL_FILE_NAME,
  LocationGroupTableData,
} from './location-group.constants';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

describe('LocationGroupComponent', () => {
  let component: LocationGroupComponent;
  let fixture: ComponentFixture<LocationGroupComponent>;
  let matDialogSpy: jasmine.SpyObj<MatDialog>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  const mockLocationGroup: LocationGroup[] = [
    {
      id: 1,
      code: 'Code1',
      name: 'Name1',
      slic: 'Slic1',
      version: 1,
      numberOfSites: 1,
    },
    {
      id: 2,
      code: 'Code2',
      name: 'Name2',
      slic: 'Slic2',
      version: 1,
      numberOfSites: 1,
    },
    {
      id: 3,
      code: 'Code3',
      name: 'Name3',
      slic: 'Slic3',
      version: 1,
      numberOfSites: 1,
    },
    {
      id: 4,
      code: 'Code4',
      name: 'Name4',
      slic: 'Slic4',
      version: 1,
      numberOfSites: 1,
    },
  ];

  const mockFilteredData: LocationGroupTableData[] = [
    {
      group: '1',
      description: '1',
      noOfSites: 1,
      checked: true,
      linkedSites: [],
      code: '1',
      name: '1',
      id: 1,
      version: 0,
    },
    {
      group: '2',
      description: '2',
      noOfSites: 2,
      checked: true,
      linkedSites: [],
      code: '2',
      name: '2',
      id: 2,
      version: 0,
    },
  ];

  const mockLinkedSite: GetLinkedSitesByGroup = {
    code: 200,
    status: 'OK',
    response: {
      locations: [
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
    noOfSites: 1,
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
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationGroupComponent],
      schemas: [NO_ERRORS_SCHEMA],
      imports: [MatSort],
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
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocationGroupComponent);
    component = fixture.componentInstance;
    matDialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    matDialogSpy.open.and.returnValue({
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
    locationServiceSpy.getLocationGroups.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          locationGroups: mockLocationGroup,
        },
      }),
    );
    locationServiceSpy.getLinkedSitesByGroup.and.returnValue(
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
      locationServiceSpy.getLinkedSitesByGroup.and.returnValue(
        of(mockLinkedSite),
      );

      commonUtilSpy.updateLoadingModal.calls.reset();

      const expectedData = [
        {
          [ColumnText.GROUP]: mockFilteredData[0].code,
          [ColumnText.DESCRIPTION_COL]: mockFilteredData[0].name,
          [ColumnText.LINKED_SITES]: mockLinkedSite.response.locations[0].name,
          [ColumnText.SLIC]: mockLinkedSite.response.locations[0].slic,
        },
        {
          [ColumnText.GROUP]: mockFilteredData[1].code,
          [ColumnText.DESCRIPTION_COL]: mockFilteredData[1].name,
          [ColumnText.LINKED_SITES]: mockLinkedSite.response.locations[0].name,
          [ColumnText.SLIC]: mockLinkedSite.response.locations[0].slic,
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
      locationServiceSpy.getLinkedSitesByGroup.and.returnValue(
        of(mockLinkedSite),
      );
      component.getLinkedSite(mockFilteredData[0], 0);
      expect(component.selectedGroup).toEqual({
        ...mockFilteredData[0],
        linkedSites: mockLinkedSite.response.locations,
      });
    });
    it('should call get linked site and successfully update selected group when succeeds', () => {
      locationServiceSpy.getLinkedSitesByGroup.and.returnValue(
        of(mockLinkedSite),
      );
      component.getLinkedSite(mockFilteredData[0], 0);
      expect(component.selectedGroup).toEqual(expectedNewData);
    });
  });
});
