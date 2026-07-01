import { PAGINATOR } from '../table-pagination.constants';
import { PaginatorIntlUtil } from './paginator-intl.util';

describe('PaginatorIntlUtil', () => {
  let paginator: PaginatorIntlUtil;

  beforeEach(() => {
    paginator = new PaginatorIntlUtil();
  });

  it('should create an instance', () => {
    expect(paginator).toBeTruthy();
  });

  it('should have default label values', () => {
    expect(paginator.firstPageLabel).toBe('First page');
    expect(paginator.itemsPerPageLabel).toBe('Items per page:');
    expect(paginator.lastPageLabel).toBe('Last page');
    expect(paginator.nextPageLabel).toBe('Next page');
    expect(paginator.previousPageLabel).toBe('Previous page');
  });

  describe('getRangeLabel', () => {
    const template = PAGINATOR;

    it('should return correct range for normal page', () => {
      const result = paginator.getRangeLabel(1, 10, 100);
      const expected = template
        .replace('%a', '11')
        .replace('%b', '20')
        .replace('%c', '100');

      expect(result).toBe(expected);
    });

    it('should cap the end range at total length', () => {
      const result = paginator.getRangeLabel(9, 10, 95);
      const expected = template
        .replace('%a', '91')
        .replace('%b', '95')
        .replace('%c', '95');

      expect(result).toBe(expected);
    });

    it('should handle zero-length dataset', () => {
      const result = paginator.getRangeLabel(0, 10, 0);
      const expected = template
        .replace('%a', '1')
        .replace('%b', '0')
        .replace('%c', '0');

      expect(result).toBe(expected);
    });

    it('should handle pageSize larger than length', () => {
      const result = paginator.getRangeLabel(0, 50, 20);
      const expected = template
        .replace('%a', '1')
        .replace('%b', '20')
        .replace('%c', '20');

      expect(result).toBe(expected);
    });
  });
});
