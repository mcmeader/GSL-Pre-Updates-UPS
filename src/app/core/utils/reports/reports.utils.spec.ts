import type { MockedObject } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from '../common/common.utils';
import { ReportsUtils } from './reports.utils';

describe('ReportsUtils', () => {
  let reportUtils: ReportsUtils;
  let commonUtilsSpy: MockedObject<CommonUtils>;

  beforeEach(() => {
    // TODO: vitest-migration: Cannot transform jasmine.createSpyObj with a dynamic variable. Please migrate this manually. See: https://vitest.dev/api/vi.html#vi-fn
    TestBed.configureTestingModule({
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'exportExcel',
            'generatePdfFromHtml',
            'updateBannerType',
          ]),
        },
      ],
    });
    reportUtils = TestBed.inject(ReportsUtils);
    commonUtilsSpy = TestBed.inject(CommonUtils) as MockedObject<CommonUtils>;
  });

  it('should be created', () => {
    expect(reportUtils).toBeTruthy();
  });
  it('should export pdf report', () => {
    const mockHtml = `<p> Demo PDF </p>`;
    reportUtils.exportPdfReport(mockHtml, 'Test', 'Test');
    expect(commonUtilsSpy.generatePdfFromHtml).toHaveBeenCalled();
  });
  it('should export CSV report', () => {
    const reportData = [
      {
        id: '1',
        name: 'Test1',
      },
    ];
    const customFooter = [[], ['Printed Date']];
    reportUtils.exportCSVReport(reportData, 'test', customFooter);
    expect(commonUtilsSpy.updateBannerType).toHaveBeenCalledWith(
      BANNER_TYPE.DOWNLOAD_SUCCESSFUL,
    );
  });
});
