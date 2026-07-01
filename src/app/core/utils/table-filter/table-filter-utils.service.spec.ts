import { TestBed } from '@angular/core/testing';

import { TableFilterUtilsService } from './table-filter-utils.service';

describe('TableFilterUtilsService', () => {
  let service: TableFilterUtilsService;

  const mockFilterData = {
    id: '1',
    name: ['Test', 'Test2'],
    date: 'August 8, 2020',
    time: '12:40',
    origSort: 'Night - N',
    updateDate: 'Oct 17, 2020',
  };
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [TableFilterUtilsService],
    });
    service = TestBed.inject(TableFilterUtilsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
  describe('createCustomFilter', () => {
    it('should check createCustomFilter value', () => {
      const filterQuery = JSON.stringify({ name: 'Test' });
      const result = service.createCustomFilter()(mockFilterData, filterQuery);
      expect(result).toBeTrue();
    });
    it('should check date value', () => {
      const filterQuery = JSON.stringify({
        name: 'Test',
        date: 'August 8, 2020',
      });
      const result = service.createCustomFilter('date', 'time')(
        mockFilterData,
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it('should check time value', () => {
      const filterQuery = JSON.stringify({
        name: 'Test',
        time: '12:40',
      });
      const result = service.createCustomFilter('date', 'time')(
        mockFilterData,
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it('should check origin sort value when dropdown fields set', () => {
      const filterQuery = JSON.stringify({
        origSort: 'Night - N',
      });
      const result = service.createCustomFilter('', '', ['origSort'])(
        mockFilterData,
        filterQuery,
      );
      expect(result).toBeTrue();
    });
    it('should check date value when multiple date fields set', () => {
      const filterQuery = JSON.stringify({
        origSort: 'Night - N',
        updateDate: 'Oct 17, 2020',
      });
      const result = service.createCustomFilter(
        '',
        '',
        ['origSort'],
        ['date', 'updateDate'],
      )(mockFilterData, filterQuery);
      expect(result).toBeTrue();
    });
  });
});
