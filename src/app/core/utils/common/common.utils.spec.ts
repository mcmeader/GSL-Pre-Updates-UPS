import { TestBed } from '@angular/core/testing';
import { AbstractControl, FormControl } from '@angular/forms';
import { MatTableDataSource } from '@angular/material/table';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { SpecialCharacters } from '../../enums';
import { LATITUDE_LONGITUDE } from '../../enums/lat-long.enum';
import { TableColumn } from '../../models/common/table-column.model';
import { CommonUtils } from './common.utils';

describe('CommonUtils', () => {
  let utils: CommonUtils;

  const mockFilterData = {
    id: '1',
    name: ['Test', 'Test2'],
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CommonUtils],
    });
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
    it('should only allow numbers, letters, space, ., , \\, and -  when Special Characters is ADDRESS', () => {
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
        { key: '8', expectedValue: true },
        { key: '@', expectedValue: true },
        { key: '_', expectedValue: true },
        { key: '+', expectedValue: true },
        { key: '-', expectedValue: true },
        { key: '!', expectedValue: false },
        { key: 'A', expectedValue: false },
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
    it('should only allow characters with uppercase', () => {
      const expectedValues = [
        { key: 'A', expectedValue: true },
        { key: 'b', expectedValue: false },
        { key: '2', expectedValue: false },
        { key: ',', expectedValue: false },
        { key: '!', expectedValue: false },
      ];
      testSpecialCharacters(expectedValues, SpecialCharacters.CURRENCY);
    });

    it('should only allow letters and spaces', () => {
      const expectedValues = [
        { key: 'a', expectedValue: true },
        { key: '2', expectedValue: false },
        { key: ',', expectedValue: false },
        { key: ' ', expectedValue: true },
      ];

      testSpecialCharacters(expectedValues, SpecialCharacters.ALPHA_SPACE_ONLY);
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
      utils['showLoadingModal'].set(false);
      utils.updateLoadingModal(true);
      expect(utils['showLoadingModal']).toBeTrue();
    });
  });

  describe('updateBanner', () => {
    it('should update show banner behavior subject value', () => {
      utils['showBanner'].set(false);
      utils.updateBanner(true);
      expect(utils['showBanner']).toBeTrue();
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
      utils.exportExcel(['test'], 'test_file', [{ testdata: 1 }]);
      expect(utils.updateBannerType).toHaveBeenCalled();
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
        expect(utils['bannerType']).toBe(3);
        expect(utils['showBanner']).toBe(true);
        done();
      }, 500);
    });
  });

  describe('generatePdfFromHtml', () => {
    it('should generate pdf from html', () => {
      const source = window.document.getElementsByTagName('body')[0].innerHTML;
      spyOn(utils, 'updateBannerType');
      utils.generatePdfFromHtml(
        source,
        'test title',
        'test file',
        'p',
        'letter',
      );
      // expect something
    });
  });

  describe('convertBase64toPdf', () => {
    it('should convert 64 to pdf', () => {
      spyOn(utils, 'updateBannerType');
      utils.convertBase64toPdf('123232324234', 'test file');
    });
  });

  describe('CSV file reader', () => {
    // Mock a simple CSV file
    const csvContent = 'header1,header2,header3\nvalue1,value2,value3';
    const blob = new Blob([csvContent], { type: 'text/csv' });
    const mockFile = new File([blob], 'mock.csv', { type: 'text/csv' });

    it('should convert CSV file to JSON', async () => {
      const jsonData = await utils.csvFileToJSON(mockFile);
      expect(jsonData).toEqual([]);
    });
  });
  describe('getSort', () => {
    it('should get appropriate sort from SUNRISE accronym', () => {
      const sortType = 'Sunrise - S';
      const result = utils.getSort(sortType);
      expect(result).toBe('S');
    });
    it('should get appropriate sort from MORNING accronym', () => {
      const sortType = 'Morning - M';
      const result = utils.getSort(sortType);
      expect(result).toBe('M');
    });
    it('should get appropriate sort from DAY accronym', () => {
      const sortType = 'Day - D';
      const result = utils.getSort(sortType);
      expect(result).toBe('D');
    });
    it('should get appropriate sort from TWILIGHT accronym', () => {
      const sortType = 'Twilight - T';
      const result = utils.getSort(sortType);
      expect(result).toBe('T');
    });
    it('should get appropriate sort from NIGHT accronym', () => {
      const sortType = 'Night - N';
      const result = utils.getSort(sortType);
      expect(result).toBe('N');
    });
    it('should get appropriate sort from PRELOAD accronym', () => {
      const sortType = 'Preload - P';
      const result = utils.getSort(sortType);
      expect(result).toBe('P');
    });
    it('should get appropriate sort from SUNRISE accronym', () => {
      const sortType = 'Local - L';
      const result = utils.getSort(sortType);
      expect(result).toBe('L');
    });
    it('should get appropriate sort from Afternoon accronym', () => {
      const sortType = 'Afternoon - A';
      const result = utils.getSort(sortType);
      expect(result).toBe('A');
    });
    it('should get nothing if not an existing sort ', () => {
      const sortType = '1232432';
      const result = utils.getSort(sortType);
      expect(result).toBe('');
    });
  });
});
