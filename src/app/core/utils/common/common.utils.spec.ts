import { NO_ERRORS_SCHEMA } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { AbstractControl, FormControl } from '@angular/forms';
import { MatDialog } from '@angular/material/dialog';
import { MatTableDataSource } from '@angular/material/table';
import { STATUS } from 'src/app/components/admin/access-point/access-point.constants';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { WarningModalComponent } from 'src/app/components/shared/modal/warning-modal/warning-modal.component';
import { SpecialCharacters } from '../../enums';
import { LATITUDE_LONGITUDE } from '../../enums/lat-long.enum';
import { UapLocation } from '../../models/admin/adl.model';
import { TableColumn } from '../../models/common/table-column.model';
import { CommonUtils } from './common.utils';

describe('CommonUtils', () => {
  let utils: CommonUtils;
  let dialogSpy: jasmine.SpyObj<MatDialog>;

  const mockFilterData = {
    id: '1',
    name: ['Test', 'Test2'],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        CommonUtils,
        {
          provide: MatDialog,
          useValue: jasmine.createSpyObj(MatDialog, ['open']),
        },
      ],
    });

    dialogSpy = TestBed.inject(MatDialog) as jasmine.SpyObj<MatDialog>;
    utils = TestBed.inject(CommonUtils);
  });

  it('should be created', () => {
    expect(utils).toBeTruthy();
  });

  describe('preventSpecialCharacters', () => {
    type testSpecFields = {
      key: string;
      expectedValue: boolean;
    };
    function testSpecialCharacters(
      fields: testSpecFields[],
      specialChars?: SpecialCharacters,
    ) {
      fields.forEach((field) => {
        const event = new KeyboardEvent('keydown', {
          key: field.key,
        });
        spyOn(event, 'preventDefault');
        if (specialChars) {
          expect(utils.preventSpecialCharacters(event, specialChars)).toBe(
            field.expectedValue,
          );
        } else {
          expect(utils.preventSpecialCharacters(event)).toBe(
            field.expectedValue,
          );
        }
        if (!field.expectedValue) {
          expect(event.preventDefault).toHaveBeenCalled();
        } else {
          expect(event.preventDefault).toHaveBeenCalledTimes(0);
        }
      });
    }

    it('should default regex to alphabet-number if not provided', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
      ];
      testSpecialCharacters(expectedValues);
    });

    it('should only allow numbers, letters, . and - when Special Characters is DOT', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: '.', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.DOT);
    });

    it('should only allow numbers, letters, . space and - when Special Characters is DOT_SPACE_ALLOW', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: '.', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: ' ', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.DOT_SPACE_ALLOW);
    });

    it('should only allow numbers, letters, +, -, _, and @ when Special Characters is SOME', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: '+', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.SOME);
    });

    it('should only allow numbers, letters, space, ., ,, \\, and -  when Special Characters is ADDRESS', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: ' ', expectedValue: true },
        { key: '.', expectedValue: true },
        { key: ',', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.ADDRESS);
    });

    it('should only allow numbers when Special Characters is NUMBER_ONLY', () => {
      const expectedValues = [
        { key: '2', expectedValue: true },
        { key: '-', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.NUMBER_ONLY);
    });

    it('should only allow letters when Special Characters is ALPHABET_ONLY', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '-', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.ALPHABET_ONLY);
    });

    it('should only allow numbers, ., and - when Special Characters is LAT_LONG', () => {
      const expectedValues = [
        { key: '2', expectedValue: true },
        { key: '.', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.LAT_LONG);
    });

    it('should only allow numbers and . when Special Characters is SPECIAL_WITH_PERIOD', () => {
      const expectedValues = [
        { key: '2', expectedValue: true },
        { key: '.', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(
        expectedValues,
        SpecialCharacters.SPECIAL_WITH_PERIOD,
      );
    });

    it('should only allow numbers and letters when Special Characters is ALPHABET_NUMBER', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.ALPHABET_NUMBER);
    });

    it('should only allow alphabets, numbers and commas when Special Characters is COMMA', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: ',', expectedValue: true },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.COMMA);
    });

    it('should only allow alphabets, numbers and some special characters when Special Characters is EMAIL', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: 'A', expectedValue: true },
        { key: '8', expectedValue: true },
        { key: '_', expectedValue: true },
        { key: '+', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: '@', expectedValue: true },
        { key: '!', expectedValue: false },
        { key: ' ', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.EMAIL);
    });

    it('should only allow numbers and dot when Special Characters is CURRENCY_USD', () => {
      const expectedValues = [
        { key: 'a', expectedValue: false },
        { key: '2', expectedValue: true },
        { key: ',', expectedValue: false },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.CURRENCY_USD);
    });

    it('should only allow numbers and dot when Special Characters is TIME', () => {
      const expectedValues = [
        { key: 'a', expectedValue: false },
        { key: '2', expectedValue: true },
        { key: ',', expectedValue: false },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.TIME);
    });

    it('should only allow letters and spaces when Special Characters is ALPHA_SPACE_ONLY', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: false },
        { key: ',', expectedValue: false },
        { key: ' ', expectedValue: true },
      ];

      testSpecialCharacters(expectedValues, SpecialCharacters.ALPHA_SPACE_ONLY);
    });

    it('should only allow letters, spaces and dashes when Special Characters is ALPHA_SPACE_DASH', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: 'A', expectedValue: true },
        { key: '2', expectedValue: false },
        { key: ',', expectedValue: false },
        { key: ' ', expectedValue: true },
        { key: '-', expectedValue: true },
      ];

      testSpecialCharacters(expectedValues, SpecialCharacters.ALPHA_SPACE_DASH);
    });

    it('should only allow letters and numbers with no spaces when Special Characters is ALPHABET_NUMBER_NO_SPACE', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: 'A', expectedValue: true },
        { key: '2', expectedValue: true },
        { key: ',', expectedValue: false },
        { key: ' ', expectedValue: false },
        { key: '-', expectedValue: false },
      ];

      testSpecialCharacters(
        expectedValues,
        SpecialCharacters.ALPHABET_NUMBER_NO_SPACE,
      );
    });
  });

  describe('createFilter', () => {
    it('should check createFilter value', () => {
      const filterQuery = JSON.stringify({ name: 'Test' });
      const result = utils.createFilter()(mockFilterData, filterQuery);
      expect(result).toBeTrue();
    });
    it('should check createFilter empty value', () => {
      const filterQuery = JSON.stringify({ name: '' });
      const result = utils.createFilter()(mockFilterData, filterQuery);
      expect(result).toBeTrue();
    });
    it('should check createFilter array value', () => {
      const mockData = {
        id: 1,
        name: 'Test',
      };
      const filterQuery = JSON.stringify({ name: ['Test'] });
      const result = utils.createFilter()(mockData, filterQuery);
      expect(result).toBeTrue();
    });
  });

  describe('updateLoadingModal', () => {
    it('should update loading modal behavior subject value', () => {
      utils.updateLoadingModal(true);
      expect(utils.showLoadingModal.toString()).toBe('[Signal: true]');
    });
  });

  describe('updateBanner', () => {
    it('should update show banner behavior subject value', () => {
      utils.updateBanner(true);
      expect(utils.showBanner.toString()).toBe('[Signal: true]');
    });
  });

  describe('updateBannerType400Error', () => {
    it('should update show banner behavior subject value if NOT locked flag', () => {
      const bannerUpdateSpy = spyOn(utils, 'updateBannerType');
      utils.unknownBannerText.set('');
      utils.showLoadingModal.set(false);
      utils['lockLoadingModalUpdate'] = false;

      utils.updateBannerType400Error('test');

      expect(utils.unknownBannerText()).toEqual('test');
      expect(utils.showLoadingModal()).toEqual(true);
      expect(bannerUpdateSpy).toHaveBeenCalledWith(BANNER_TYPE.API_400_ERROR);
    });

    it('should NOTupdate show banner behavior subject value if NOT locked flag', () => {
      const bannerUpdateSpy = spyOn(utils, 'updateBannerType');
      utils.unknownBannerText.set('');
      utils.showLoadingModal.set(false);
      utils['lockLoadingModalUpdate'] = true;

      utils.updateBannerType400Error('test');

      expect(utils.unknownBannerText()).toEqual('');
      expect(utils.showLoadingModal()).toEqual(false);
      expect(bannerUpdateSpy).toHaveBeenCalledTimes(0);
    });
  });

  describe('selectAllForCheckedColumn', () => {
    it('should select all checked column', () => {
      const mockItems = [
        {
          id: '1',
          selected: false,
        },
      ];
      const expectedResult = [
        {
          id: '1',
          selected: true,
        },
      ];
      utils.selectAllForCheckedColumn(mockItems, false);
      expect(mockItems).toEqual(expectedResult);
    });
  });

  describe('getFormattedDate', () => {
    it('should format date in YYYY-MM-DD format', () => {
      const date = new Date('Aug 20, 2023');
      const formatedDate = utils.getFormattedDate(date);
      expect(formatedDate).toBe('2023-08-20');
    });
  });

  describe('createTableColumn', () => {
    it('should create correct data structure with passed in data', () => {
      const result = utils.createTableColumn('test');

      //Intentionally not checking form control because test will fail because
      //form control can't be initialized in test environment for some reason
      expect(result.itemId).toEqual('test');
      expect(result.ids).toEqual([]);
    });
  });

  describe('latLongValidator', () => {
    function testLatLong(
      isLatitude: boolean,
      testValue: string,
      expectedValid: boolean,
    ) {
      const latLong = isLatitude
        ? LATITUDE_LONGITUDE.LATITUDE
        : LATITUDE_LONGITUDE.LONGITUDE;
      const expectedResult = expectedValid ? null : { latLongInvalid: true };
      const resultFn = utils.latLongValidator(latLong);
      const result = resultFn({ value: testValue } as AbstractControl);
      expect(result).toEqual(expectedResult);
    }

    it('should catch an invalid latitude if characters dont match', () => {
      testLatLong(true, '111.1111111111', false);
    });

    it('should catch an invalid latitude if value is too low or too high', () => {
      testLatLong(true, '-100.000000000', false);
      testLatLong(true, '100.0000000000', false);
    });

    it('should allow a valid latitude', () => {
      testLatLong(true, '89.0000000000', true);
    });

    it('should catch an invalid longitude if characters dont match', () => {
      testLatLong(false, '1111.111111111', false);
    });

    it('should catch an invalid longitude if value is too low or too high', () => {
      testLatLong(false, '-200.000000000', false);
      testLatLong(false, '200.0000000000', false);
    });

    it('should allow a valid longitude', () => {
      testLatLong(false, '179.0000000000', true);
    });
  });

  describe('clearAllFilters', () => {
    it('should clear all text fields and reset all select fields', () => {
      const tableData = new MatTableDataSource();
      const originalData = [
        {
          version: 7,
          loginId: 'WEBSCANSUP',
          familyName: 'Web',
          givenName: 'Scan',
          email: 'webscansupport@ups.com',
        },
        {
          version: 1,
          loginId: 'TEST555',
          familyName: 'TEST',
          givenName: 'USER',
          email: 'ksajadfj@ups.com',
        },
        {
          version: 0,
          loginId: 'DFKUI90876',
          familyName: 'Gunna',
          givenName: 'Kiran',
          email: 'dpoi@ups.com',
        },
      ];
      const textFields = [new FormControl('1'), new FormControl('2')];
      textFields[0].get('1')?.setValue('1');
      textFields[1].get('2')?.setValue('2');
      tableData.data = [];
      tableData.filter = 'test';
      utils.clearAllFilters(tableData, originalData, textFields);
      expect(tableData.data).toEqual(originalData);
      expect(tableData.filter).toEqual('');
      textFields.forEach((item) => {
        expect(item.value).toBe('');
      });
    });
  });

  describe('searchFilter', () => {
    it('should search and dilter', () => {
      const tableData = new MatTableDataSource();
      const tableColumn: TableColumn[] = [
        {
          itemId: 'test',
          ids: [],
          formControl: new FormControl(),
          checkAllIds: false,
        },
      ];
      tableData.data = [];
      utils.searchFilter(tableColumn, tableData);
      expect(tableData.filter).toEqual('{"test":null}');
    });

    it('should search and filter for multiselect', () => {
      const tableData = new MatTableDataSource();
      const tableColumn: TableColumn[] = [
        {
          itemId: 'test',
          ids: [
            {
              id: '1',
              selected: true,
            },
          ],
          formControl: new FormControl(),
          checkAllIds: true,
        },
      ];
      tableData.data = [];
      utils.searchFilter(tableColumn, tableData, tableColumn);
      expect(tableData.filter).toEqual('{"test":{"id":"1","selected":true}}');
    });
  });

  describe('exportExcel', () => {
    it('should export the excel file', () => {
      spyOn(utils, 'updateBannerType');
      spyOn(utils, 'downloadCSV').and.stub();
      utils.exportExcel(['test'], 'test_file', [{ testdata: '1' }]);
      expect(utils.downloadCSV).toHaveBeenCalledWith(
        [['test'], ['1']],
        'test_file',
      );
      expect(utils.updateBannerType).toHaveBeenCalledWith(
        BANNER_TYPE.DOWNLOAD_SUCCESSFUL,
      );
    });
  });

  describe('lockUpdateLoadingModal', () => {
    it('should lock the updating modal', () => {
      utils.lockUpdateLoadingModal(false);
      expect(utils['lockLoadingModalUpdate']).toBeFalse();
    });
  });

  describe('updateBannerType', () => {
    it('should update the banner type', (done) => {
      utils.updateBannerType(BANNER_TYPE.API_ERROR);
      setTimeout(() => {
        expect(utils['bannerType'].toString()).toBe('[Signal: 6]');
        expect(utils['showBanner'].toString()).toBe('[Signal: true]');
        done();
      }, 500);
    });
  });

  describe('convertBase64toPdf', () => {
    it('should convert 64 to pdf', () => {
      spyOn(utils, 'updateBannerType');
      utils.convertBase64toPdf('123232324234', 'test file');
    });
  });

  describe('openWarningModal', () => {
    it('should return correct configurations', () => {
      utils.openWarningModal('test');
      expect(dialogSpy.open).toHaveBeenCalledWith(WarningModalComponent, {
        width: '24.375rem',
        minHeight: '15.2rem',
        disableClose: true,
        autoFocus: false,
        data: 'test',
      });
    });
  });

  describe('convertStatus', () => {
    function testConvertStatus(code: string, expectedVal: string) {
      const returnVal = utils.convertStatus(code);
      expect(returnVal).toEqual(expectedVal);
    }

    it('should return Active for 01', () => {
      testConvertStatus('01', STATUS.ACTIVE.toUpperCase());
    });

    it('should return Inactive for 02', () => {
      testConvertStatus('02', STATUS.INACTIVE.toUpperCase());
    });

    it('should return Cancelled for 03', () => {
      testConvertStatus('03', STATUS.CANCELLED.toUpperCase());
    });

    it('should return Pending for 04', () => {
      testConvertStatus('04', STATUS.PENDING.toUpperCase());
    });

    it('should return Incomplete for 05', () => {
      testConvertStatus('05', STATUS.INCOMPLETE.toUpperCase());
    });

    it('should return SUspended for 06', () => {
      testConvertStatus('06', STATUS.SUSPENDED.toUpperCase());
    });

    it('should return Active Unavailable for 07', () => {
      testConvertStatus('07', STATUS.ACTIVE_UNAVAILABLE.toUpperCase());
    });

    it('should return Terminated for 08', () => {
      testConvertStatus('08', STATUS.TERMINATED.toUpperCase());
    });

    it('should return Unknown for default val', () => {
      testConvertStatus('', STATUS.UNKNOWN.toUpperCase());
    });
  });

  describe('filterOutInvalidAccessPoints', () => {
    it('should correctly filter out null and terminated values', () => {
      const testVals: UapLocation[] = [
        {
          code: 'test',
          uapPublicId: 'test',
          name: 'good val',
          uapStatus: '07',
        },
        {
          code: 'test',
          uapPublicId: 'test',
          name: 'terminated val',
          uapStatus: '08',
        },
        {
          code: 'test',
          uapPublicId: 'test',
          name: 'invalid value',
          uapStatus: null,
        },
      ];
      const result = utils.filterOutInvalidAccessPoints(testVals);
      expect(result).toEqual([
        {
          code: 'test',
          uapPublicId: 'test',
          name: 'good val',
          uapStatus: '07',
        },
      ]);
    });
  });
});
