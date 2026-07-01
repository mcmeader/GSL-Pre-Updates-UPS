import { TestBed } from '@angular/core/testing';

import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { CommonUtils } from '../common/common.utils';
import { ReportsUtils } from './reports.utils';

describe('ReportsUtils', () => {
  let reportUtils: ReportsUtils;
  let commonUtilsSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'exportExcel',
            'generatePdfFromHtml',
            'updateBannerType',
            'updateLoadingModal',
            'downloadCSV',
            'lockUpdateLoadingModal',
          ]),
        },
      ],
    });
    reportUtils = TestBed.inject(ReportsUtils);
    commonUtilsSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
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
    const customHeader = [
      ['', '', '', '', `${'Test report'}`, '', '', '', '', ''],
    ];
    const reportData = [
      {
        id: '1',
        name: 'Test1',
      },
    ];
    const customFooter = [[], ['Printed Date']];
    reportUtils.exportCSVReport(reportData, 'Test', customHeader, customFooter);
    expect(commonUtilsSpy.updateBannerType).toHaveBeenCalledWith(
      BANNER_TYPE.DOWNLOAD_SUCCESSFUL,
    );
  });
});
