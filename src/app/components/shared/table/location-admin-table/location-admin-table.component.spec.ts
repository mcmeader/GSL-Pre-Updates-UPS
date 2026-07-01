import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { of } from 'rxjs';
import { Location } from 'src/app/core/models/admin/location-admin.model';
import { LocationService } from 'src/app/core/services/admin/location/location.service';
import { mockLocations } from 'src/app/core/services/admin/location/location.service.spec';
import { UserService } from 'src/app/core/services/user/user.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import {
  MOCK_ALL_COUNTRIES,
  MOCK_LOCATION_GROUPS,
  MOCK_LOCATION_PROFILE,
  MOCK_LOCATIONS_BY_GROUP,
  MOCK_USER,
} from '../../mock-api-return-values.constants';
import { BUTTON_CLICK } from '../../modal/exit-modal/exit-modal.constants';
import { WarningModalComponent } from '../../modal/warning-modal/warning-modal.component';
import { LocationAdminTableComponent } from './location-admin-table.component';
import {
  ColumnIds,
  CONSTS,
  EXCEL_FILE_NAME,
} from './location-admin-table.constants';

describe('LocationAdminTableComponent', () => {
  let component: LocationAdminTableComponent;
  let fixture: ComponentFixture<LocationAdminTableComponent>;
  let userServiceSpy: jasmine.SpyObj<UserService>;
  let locationServiceSpy: jasmine.SpyObj<LocationService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;
  let dialogSpy: jasmine.SpyObj<MatDialog>;
  const mockLocationsByGroup = MOCK_LOCATIONS_BY_GROUP;
  const mockLocationProfile = MOCK_LOCATION_PROFILE;
  const mockLocationGroups = MOCK_LOCATION_GROUPS;
  const mockAllCountries = MOCK_ALL_COUNTRIES;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [LocationAdminTableComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'resetCheckBoxes',
            'resetTextFields',
            'filterOptions',
            'filterColumnOnSelect',
            'preventSpecialCharacters',
            'handleCheckBoxSelection',
            'selectAllForCheckedColumn',
            'selectAllForDropdowns',
            'createTableColumn',
            'createFilter',
            'searchFilter',
            'clearAllFilters',
            'updateBannerType',
            'openWarningModal',
            'exportExcel',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open', 'close']),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationsByGroup',
            'getLocationProfile',
            'getLocationGroups',
            'getAllCountries',
            'addLocation',
            'updateLocation',
            'getCurrentLocation$',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocationAdminTableComponent);
    component = fixture.componentInstance;
    component.dataSource.data = mockLocationsByGroup;
    userServiceSpy = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
    userServiceSpy.getCurrentUser$.and.returnValue(of(MOCK_USER));
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as jasmine.SpyObj<LocationService>;
    locationServiceSpy.getLocationsByGroup.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: { locations: mockLocationsByGroup },
      }),
    );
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
    locationServiceSpy.getAllCountries.and.returnValue(
      of({
        code: 200,
        status: 'OK',
        response: { country: mockAllCountries },
      }),
    );
    locationServiceSpy.addLocation.and.returnValue(of());
    locationServiceSpy.updateLocation.and.returnValue(of());
    locationServiceSpy.getCurrentLocation$.and.returnValue(
      of({
        location: MOCK_LOCATION_PROFILE,
        groupCode: 'TEST',
      }),
    );
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    commonUtilSpy.openWarningModal.and.returnValue({
      afterClosed: () => of({ button: BUTTON_CLICK.ACCEPT }),
    } as MatDialogRef<WarningModalComponent, unknown>);

    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    dialogSpy.open.and.returnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);

    component.locationCodeData = {
      itemId: 'test location code',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    component.locationNameData = {
      itemId: 'test location name',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.locationGroupsData = {
      itemId: 'test groups',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.packageSlicData = {
      itemId: 'test package',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.hubSlicData = {
      itemId: 'test hub',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.mnemonicData = {
      itemId: 'test mnemonic',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.countryData = {
      itemId: 'test country',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.regionData = {
      itemId: 'test region',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.districtData = {
      itemId: 'test district',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.messagingData = {
      itemId: 'test messaging',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.gioData = {
      itemId: 'test gio',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.byodData = {
      itemId: 'test byod',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.idoData = {
      itemId: 'test ido',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.apiKeyData = {
      itemId: 'test api',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };
    component.setupData = {
      itemId: 'test setup',
      ids: [],
      formControl: new FormControl(''),
      checkAllIds: true,
    };

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('clearAllFilters', () => {
    it('should clear all filter values when clicked', () => {
      component.clearAllFilters();
      expect(component.locationCodeData.formControl.value).toBe('');
      expect(component.locationNameData.formControl.value).toBe('');
      expect(component.packageSlicData.formControl.value).toBe('');
      expect(component.hubSlicData.formControl.value).toBe('');
      expect(component.mnemonicData.formControl.value).toBe('');
      expect(component.countryData.formControl.value).toBe('');
      expect(component.regionData.formControl.value).toBe('');
      expect(component.districtData.formControl.value).toBe('');
      expect(component.setupData.ids).toEqual([]);
      expect(component.messagingData.ids).toEqual([]);
      expect(component.gioData.ids).toEqual([]);
      expect(component.byodData.ids).toEqual([]);
      expect(component.idoData.ids).toEqual([]);
      expect(component.apiKeyData.ids).toEqual([]);
    });
  });

  describe('exportExcel', () => {
    it('should open excel sheet', () => {
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('location-admin-data');
    });

    it('should include groups in exported row data to align with headers', () => {
      const exportRow = {
        ...mockLocationsByGroup[0],
        locationGroups: ['GRP1', 'GRP2'],
      };
      component.dataSource.filteredData = [exportRow as Location];

      component.exportExcel();

      const exportCallArgs = commonUtilSpy.exportExcel.calls.mostRecent().args;
      const exportedRows = exportCallArgs[2] as Array<Record<string, unknown>>;
      const exportedRow = exportedRows[0];

      expect(exportedRow.locationGroups).toBe('GRP1,GRP2');
      expect(Object.keys(exportedRow).indexOf('locationGroups')).toBe(
        Object.keys(exportedRow).indexOf('mnemonic') + 1,
      );
      expect(Object.keys(exportedRow).indexOf('country')).toBe(
        Object.keys(exportedRow).indexOf('locationGroups') + 1,
      );
    });

    it('should export excel sheet with empty data', () => {
      component.dataSource.filteredData = [];
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('location-admin-data');
    });
  });

  describe('removeLocationDialog', () => {
    it('should open warning location popup', () => {
      const spyOnRemovedLocation = spyOn(component, 'openRemoveLocationDialog');
      const selected: Location = {
        ...mockLocations[0],
        locationName: 'parsipany',
      };
      component.removeLocationDialog(selected, 0);
      expect(spyOnRemovedLocation).toHaveBeenCalled();
    });
  });

  describe('onRemoveLocation', () => {
    it('should remove selected location from table', () => {
      component.selectedLocation = {
        ...mockLocations[0],
        index: 1,
        locationName: 'NOUAKCHOTT',
      };
      component.onRemoveLocation();
      expect(component.dataSource.data.length).toBe(3);
      expect(component.removeLocationConfirm).toBeFalse();
    });
  });
  describe('search', () => {
    it('should search for given string', () => {
      component.search();

      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe(' onStatusChangeForDropdowns', () => {
    it('should change status', () => {
      const spySearch = spyOn(component, 'search');
      const mock = {
        itemId: ColumnIds.GIO,
        ids: [],
        formControl: new FormControl(''),
        checkAllIds: true,
      };
      component.onStatusChangeForDropdowns('ACTIVE', mock);
      expect(spySearch).toHaveBeenCalled();
    });
  });
  describe('addLocation', () => {
    it('should open a dialog when clicked on add Location', () => {
      component.addLocation();
      expect(dialogSpy.open).toHaveBeenCalled();
    });
  });
  describe('editLocation', () => {
    it('should open a dialog when clicked on edit Location', () => {
      component.editLocation(mockLocationsByGroup[0]);
      expect(dialogSpy.open).toHaveBeenCalled();
    });
  });
  describe('emitRadioButtonChange', () => {
    it('should emit radio button change', () => {
      const emit = spyOn(component['radioButtonChange'], 'emit');
      const mock = {
        target: {
          value: true,
        },
      } as unknown as Event;
      component.emitRadioButtonChange(mock);
      expect(emit).toHaveBeenCalled();
    });
  });
  describe('openRemoveLocationDialog', () => {
    it('should open warning modal with correct data', () => {
      component.selectedLocation = {
        ...mockLocations[0],
        index: 0,
        locationName: 'Test',
      };
      component.openRemoveLocationDialog();

      expect(commonUtilSpy.openWarningModal).toHaveBeenCalledWith({
        header: CONSTS.REMOVE_LOCATION,
        body: CONSTS.CONFIRM_REMOVE,
        extraText: component.selectedLocation?.locationName,
      });
    });
  });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.locationCodeData.formControl.setValue('');
      component.locationNameData.formControl.setValue('');
      component.packageSlicData.formControl.setValue('');
      component.hubSlicData.formControl.setValue('');
      component.mnemonicData.formControl.setValue('');
      component.countryData.formControl.setValue('');
      component.regionData.formControl.setValue('');
      component.districtData.formControl.setValue('');
      expect(component.isFilterEnabled).toBeFalse();
    });
    it('should enable filter if any text fields are not empty', () => {
      component.locationCodeData.formControl.setValue('');
      component.locationNameData.formControl.setValue('');
      component.packageSlicData.formControl.setValue('');
      component.hubSlicData.formControl.setValue('');
      component.mnemonicData.formControl.setValue('');
      component.countryData.formControl.setValue('');
      component.regionData.formControl.setValue('');
      component.districtData.formControl.setValue('');
      const num = Math.ceil(Math.random() * 14);
      switch (num) {
        case 1:
          component.locationCodeData.formControl.setValue('1');
          break;
        case 2:
          component.locationNameData.formControl.setValue('1');
          break;
        case 3:
          component.packageSlicData.formControl.setValue('1');
          break;
        case 4:
          component.hubSlicData.formControl.setValue('1');
          break;
        case 5:
          component.mnemonicData.formControl.setValue('1');
          break;
        case 6:
          component.countryData.formControl.setValue('1');
          break;
        case 7:
          component.regionData.formControl.setValue('1');
          break;
        case 8:
          component.districtData.formControl.setValue('1');
          break;
        case 9:
          component.setupData.ids = [{ id: '1', selected: true }];
          break;
        case 10:
          component.messagingData.ids = [{ id: '1', selected: true }];
          break;
        case 11:
          component.gioData.ids = [{ id: '1', selected: true }];
          break;
        case 12:
          component.byodData.ids = [{ id: '1', selected: true }];
          break;
        case 13:
          component.idoData.ids = [{ id: '1', selected: true }];
          break;
        case 14:
          component.apiKeyData.ids = [{ id: '1', selected: true }];
          break;
      }
      expect(component.isFilterEnabled).toBeTrue();
    });
  });
});
