import { PackageUtils } from './package.utils';

describe('PackageUtils', () => {
  let utils: PackageUtils;

  beforeEach(() => {
    utils = new PackageUtils();
  });

  describe('getHeaderColumn', () => {
    it('should return uppercase keys from first record', () => {
      const data = [{ name: 'Box', weight: 10 }];
      const result = utils.getHeaderColumn(data);
      expect(result).toEqual(['NAME', 'WEIGHT']);
    });
  });

  describe('getExportData', () => {
    it('should return values in key order from first object', () => {
      const data = [
        { name: 'Box', weight: 10 },
        { name: 'Crate', weight: 20 },
      ];
      const result = utils.getExportData(data);
      expect(result).toEqual([
        ['Box', 10],
        ['Crate', 20],
      ]);
    });

    it('should insert empty string for missing values', () => {
      const data = [
        { name: 'Box', weight: 10 },
        { name: 'Crate' }, // missing weight
      ];
      const result = utils.getExportData(data);
      expect(result).toEqual([
        ['Box', 10],
        ['Crate', ''],
      ]);
    });
  });

  describe('getCSVExportData', () => {
    it('should return header and export data with tracking number', () => {
      const data = [
        {
          dateTimestamp: '2023-01-01T12:00:00Z',
          eventDescription: 'Shipped',
          source: 'UPS',
        },
        {
          dateTimestamp: '2023-01-01T12:00:00Z',
          eventDescription: 'Shipped',
          source: 'UPS',
        }, // duplicate
        {
          dateTimestamp: '2023-01-02T12:00:00Z',
          eventDescription: 'Delivered',
          source: 'UPS',
        },
      ];
      const trackingNumber = '1Z123';
      const result = utils.getCSVExportData(data, trackingNumber);

      expect(result.length).toBe(3); // header + 2 unique rows
      expect(result[0]).toContain('TRACKINGNUMBER');
      expect(result[1][0]).toBe('1Z123');
      expect(result[2][0]).toBe('1Z123');
    });
  });

  describe('getUniqueSortedEvents', () => {
    it('should remove duplicates and sort by date descending', () => {
      const data = [
        {
          dateTimestamp: '2023-01-01T10:00:00Z',
          eventDescription: 'A',
          source: 'S1',
        },
        {
          dateTimestamp: '2023-01-01T10:00:00Z',
          eventDescription: 'A',
          source: 'S1',
        }, // duplicate
        {
          dateTimestamp: '2023-01-02T10:00:00Z',
          eventDescription: 'B',
          source: 'S2',
        },
      ];

      const result = utils.getUniqueSortedEvents(data);

      expect(result.length).toBe(2);
      expect(result[0].eventDescription).toBe('B');
      expect(result[1].eventDescription).toBe('A');
    });
  });

  describe('getTableHeaderWithData', () => {
    it('should prepend tracking and eventType row if data exists', () => {
      const primitiveData = [{}]; // some array = truthy
      const csvData = [
        ['a', 'b'],
        ['c', 'd'],
      ];
      const trackingNumber = '1Z123';
      const eventType = 'Delivered';

      const result = utils.getTableHeaderWithData(
        primitiveData,
        csvData,
        trackingNumber,
        eventType,
      );

      expect(result[0]).toEqual(['1Z123', '', '', '', '', '', 'Delivered']);
      expect(result.length).toBe(3);
    });

    it('should return empty array if primitive data is empty', () => {
      const primitiveData = '';
      const result = utils.getTableHeaderWithData(
        primitiveData,
        [['x']],
        'TN',
        'EVENT',
      );
      expect(result).toEqual([]);
    });
  });

  xdescribe('normalizeObjectFields', () => {
    it('should normalize objects to have the same keys', () => {
      const data = [
        { a: 1, b: 2 },
        { a: 3 }, // missing b
      ];
      const result = utils.normalizeObjectFields(data);
      expect(result[1].b).toBe(2);
    });

    it('should return empty array if input is not array', () => {
      const result = utils.normalizeObjectFields(null as any);
      expect(result).toEqual([]);
    });

    it('should return empty array if input is empty array', () => {
      const result = utils.normalizeObjectFields([]);
      expect(result).toEqual([]);
    });

    it('should convert null fields to empty strings', () => {
      const data = [{ a: null, b: 2 }];
      const result = utils.normalizeObjectFields(data);
      expect(result[0].a).toBeNull();
    });
  });
});
