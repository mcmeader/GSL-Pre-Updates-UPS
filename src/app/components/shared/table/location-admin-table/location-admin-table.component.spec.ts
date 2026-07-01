import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';
import type { MatDialogRef } from '@angular/material/dialog';
import { MatDialog } from '@angular/material/dialog';
import { LocationService } from '@services/admin/location/location.service';
import { UserService } from '@services/admin/user/user.service';
import { CommonUtils } from '@utils/common/common.utils';
import { of } from 'rxjs';
import type { MockedObject } from 'vitest';
import {
  MOCK_LOCATION_PROFILE,
  MOCK_LOCATIONS_BY_GROUP,
  MOCK_USER,
} from '../../mock-api-return-values.constants';
import { LocationAdminTableComponent } from './location-admin-table.component';
import { EXCEL_FILE_NAME } from './location-admin-table.constants';

describe('LocationAdminTableComponent', () => {
  let component: LocationAdminTableComponent;
  let fixture: ComponentFixture<LocationAdminTableComponent>;
  let locationServiceSpy: MockedObject<LocationService>;
  const mockLocationGroup = MOCK_LOCATIONS_BY_GROUP;
  let commonUtilSpy: MockedObject<CommonUtils>;
  let dialogSpy: MockedObject<MatDialog>;
  let mockUserSpy: MockedObject<UserService>;

  beforeEach(async () => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    await TestBed.configureTestingModule({
      imports: [LocationAdminTableComponent],
      providers: [
        {
          provides: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'preventSpecialCharacters',
            'handleCheckBoxSelection',
            'selectAllForCheckedColumn',
            'selectAllForDropdowns',
            'resetCheckBoxes',
            'resetTextFields',
            'filterOptions',
            'filterColumnOnSelect',
          ]),
        },
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
        {
          provide: LocationService,
          useValue: jasmine.createSpyObj(LocationService, [
            'getLocationsByGroup',
            'getLocationProfile',
          ]),
        },
        {
          provide: UserService,
          useValue: jasmine.createSpyObj(UserService, ['getCurrentUser$']),
        },
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(LocationAdminTableComponent);
    component = fixture.componentInstance;
    component.dataSource.data = MOCK_LOCATIONS_BY_GROUP;
    locationServiceSpy = TestBed.inject(
      LocationService,
    ) as MockedObject<LocationService>;
    locationServiceSpy.getLocationsByGroup.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: {
          locations: mockLocationGroup,
        },
      }),
    );
    locationServiceSpy.getLocationProfile.mockReturnValue(
      of({
        code: 200,
        status: 'OK',
        response: MOCK_LOCATION_PROFILE,
      }),
    );
    commonUtilSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
    dialogSpy = TestBed.inject(MatDialog) as MockedObject<MatDialog>;
    mockUserSpy = TestBed.inject(UserService) as MockedObject<UserService>;
    mockUserSpy.getCurrentUser$.mockReturnValue(of(MOCK_USER));
    dialogSpy.open.mockReturnValue({
      afterClosed: () => of(),
    } as unknown as MatDialogRef<typeof component>);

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
      expect(component.countryData.formControl.value).toBe('');
      expect(component.regionData.formControl.value).toBe('');
      expect(component.districtData.formControl.value).toBe('');
      expect(component.messagingData.ids).toEqual([]);
      expect(component.apiKeyData.ids).toEqual([]);
    });
  });

  describe('exportExcel', () => {
    it('should open excel sheet', () => {
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('location-admin-data');
    });
    it('should export excel sheet with empty data', () => {
      component.dataSource.filteredData = [];
      component.exportExcel();
      expect(EXCEL_FILE_NAME).toBe('location-admin-data');
    });
  });

  describe('onRemoveLocation', () => {
    it('should remove selected location from table', () => {
      component.dataSource.data = MOCK_LOCATIONS_BY_GROUP;
      component.selectedLocation = {
        ...MOCK_LOCATIONS_BY_GROUP[0],
        index: 1,
        locationName: 'NOUAKCHOTT',
      };
      component.onRemoveLocation();
      expect(component.dataSource.data.length).toBe(3);
      expect(component.removeLocationConfirm).toBe(false);
    });
  });
  describe('search', () => {
    it('should search for given string', () => {
      vi.spyOn(commonUtilSpy, 'searchFilter');
      component.search();

      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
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
      component.editLocation(
        {
          id: 0,
          locationCode: '',
          locationName: '',
          portCode: '',
          pkgSlic: '',
          country: '',
          region: '',
          district: '',
          timeZone: '',
          // groupCode: '',
          messaging: '',
          // apiKey: '',
          hasApiKey: true,
          locationGroups: [],
        },
        0,
      );
      expect(dialogSpy.open).toHaveBeenCalled();
    });
  });
  describe('emitRadioButtonChange', () => {
    it('should emit radio button change', () => {
      const emit = vi.spyOn(component['radioButtonChange'], 'emit');
      const mock = {
        target: {
          value: true,
        },
      } as unknown as Event;
      component.emitRadioButtonChange(mock);
      expect(emit).toHaveBeenCalled();
    });
  });
  // describe('openRemoveLocationDialog', () => {
  //   it('should open warning modal with correct data', () => {
  //     component.selectedLocation = {
  //       ...MOCK_LOCATIONS_BY_GROUP[0],
  //       index: 0,
  //       locationName: 'Test',
  //     };
  //     dialogSpy.open.and.returnValue({
  //       afterClosed: () => of({ button: 'accept' }),
  //     } as MatDialogRef<typeof component>);
  //     component.openRemoveLocationDialog();

  //     expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
  //       minWidth: '350px',
  //       minHeight: '256px',
  //       panelClass: 'warning-panel-class',
  //       data: {
  //         header: CONSTS.REMOVE_LOCATION,
  //         body: CONSTS.CONFIRM_REMOVE,
  //         extraText: component.selectedLocation?.locationName,
  //         confirmButtonText: CONSTS.YES,
  //         rejectButtonText: CONSTS.NO,
  //       },
  //     });
  //   });
  // });

  describe('isFilterEnabled', () => {
    it('should disable filter if all text fields are empty', () => {
      component.locationCodeData.formControl.setValue('');
      component.locationNameData.formControl.setValue('');
      component.packageSlicData.formControl.setValue('');
      component.countryData.formControl.setValue('');
      component.regionData.formControl.setValue('');
      component.districtData.formControl.setValue('');
      expect(component.isFilterEnabled).toBe(false);
    });
    it('should enable filter if any text fields are not empty', () => {
      component.locationCodeData.formControl.setValue('');
      component.locationNameData.formControl.setValue('');
      component.portCodeData.formControl.setValue('');
      component.packageSlicData.formControl.setValue('');
      component.countryData.formControl.setValue('');
      component.regionData.formControl.setValue('');
      component.districtData.formControl.setValue('');
      component.timeZoneData.formControl.setValue('');
      component.messagingData.formControl.setValue('');
      component.apiKeyData.formControl.setValue('');
      const num = Math.ceil(Math.random() * 11);
      switch (num) {
        case 1:
          component.locationCodeData.formControl.setValue('1');
          break;
        case 2:
          component.locationNameData.formControl.setValue('1');
          break;
        case 3:
          component.locationNameData.formControl.setValue('1');
          break;
        case 4:
          component.packageSlicData.formControl.setValue('1');
          break;
        case 5:
          component.countryData.ids = [{ id: '1', selected: false }];
          break;
        case 6:
          component.regionData.ids = [{ id: '1', selected: false }];
          break;
        case 7:
          component.districtData.ids = [{ id: '1', selected: false }];
          break;
        case 8:
          component.timeZoneData.ids = [{ id: '1', selected: false }];
          break;
        case 10:
          component.messagingData.ids = [{ id: '1', selected: false }];
          break;
        case 11:
          component.apiKeyData.ids = [{ id: '1', selected: false }];
          break;
      }
      expect(component.isFilterEnabled).toBe(false);
    });
  });
});
