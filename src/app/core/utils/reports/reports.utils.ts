import { Injectable } from '@angular/core';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from '../common/common.utils';

@Injectable({
  providedIn: 'root',
})
export class ReportsUtils {
  constructor(private readonly commonUtils: CommonUtils) {}

  /**
   * Used to export CSV report of given parameters
   *
   * @param {*} report
   * @param {string} fileName
   * @param {(string[][] | null)} [_customFooter=null]
   *
   * @memberof ReportsUtils
   */
  exportCSVReport<T>(
    report: T[],
    fileName: string,
    customFooter: string[][] | null = null,
    customColumnHeading: string[] | null = null,
    includeHeader: boolean = true,
    orderedKeys: string[] | null = null,
    withOutHeader = false,
  ) {
    const normalizeObjectFields = this.normalizeObjectFields(report as []);
    const firstRecord = normalizeObjectFields[0];
    const columnHeading = Object.keys(firstRecord).map((i) => {
      return `${i.toUpperCase()}`;
    });
    const dataToExport: string[][] = [];

    if (includeHeader) {
      dataToExport.push(customColumnHeading ?? columnHeading);
    }

    // Get the ordered keys from the first object
    const keys = orderedKeys ?? Object.keys(firstRecord);

    // Process each row based on the key order
    const reportDataItems = report.map(
      (row: any) => keys.map((key) => row[key] ?? ''), // Maintain order and handle missing values
    );

    // write each value to an array, push to array of arrays for worksheet
    reportDataItems.forEach((row) => {
      const exportedRow = [];
      for (const key in row) {
        exportedRow.push(row[key]);
      }
      dataToExport.push(exportedRow as string[]);
    });

    if (customFooter) {
      customFooter.forEach((val) => {
        dataToExport.push(val);
      });
    }
    const reportColumnHeading =
      withOutHeader || includeHeader ? null : columnHeading;
    this.commonUtils.exportExcel(reportColumnHeading, fileName, dataToExport);
    this.commonUtils.updateBannerType(BANNER_TYPE.DOWNLOAD_SUCCESSFUL);
  }

  normalizeObjectFields<T extends Record<string, any>>(data: T[]): T[] {
    if (!Array.isArray(data) || data.length === 0) return [];

    // Collect all unique keys from all records
    const keys = new Set<string>();
    data.forEach((item) => Object.keys(item).forEach((key) => keys.add(key)));

    // Normalize each record to ensure all keys exist
    return data.map((item) => {
      const newItem = { ...item } as any;
      keys.forEach((key) => {
        if (!(key in newItem) || newItem[key] === null) {
          newItem[key] = '';
        }
      });
      return newItem;
    });
  }
}
