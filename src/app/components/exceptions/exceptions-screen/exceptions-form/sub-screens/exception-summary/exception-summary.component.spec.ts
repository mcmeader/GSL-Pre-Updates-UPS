import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MatTableDataSource } from '@angular/material/table';
import { of } from 'rxjs';
import { BANNER_TYPE } from 'src/app/components/banner/banner.constants';
import { ExceptionsService } from 'src/app/core/services/exceptions/exceptions.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { CommonExceptionsUtils } from '../../../shared/common-utils/common-exceptions.utils';
import { BUTTON_ACTION } from '../../exceptions-form.constants';
import { ExceptionSummaryComponent } from './exception-summary.component';
import { SummaryItem } from './exception-summary.constants';

describe('ExceptionSummaryComponent', () => {
  let component: ExceptionSummaryComponent;
  let fixture: ComponentFixture<ExceptionSummaryComponent>;
  let exceptionsServiceSpy: jasmine.SpyObj<ExceptionsService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  const MOCK_DISPLAY_DATA = {
    eventType: 'N2 - BREAKDOWN',
    reason: '16 - BREAKDOWN ON PROPERTY',
    status: '',
    resolution: '77 - FORWARDED TO DESTINATION',
    tableData: [
      {
        originalTrackno: '1Z5947YY7731382371',
        originalShipper: '5947YY',
        originalTracknoIs1Z: true,
        rtsTracknoIs1Z: false,
      },
    ],
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ExceptionSummaryComponent],
      schemas: [NO_ERRORS_SCHEMA],
      providers: [
        {
          provide: CommonExceptionsUtils,
          useValue: jasmine.createSpyObj(CommonExceptionsUtils, [
            'reprintLabels',
          ]),
        },
        {
          provide: ExceptionsService,
          useValue: jasmine.createSpyObj(ExceptionsService, [
            'printOtherExceptionsLabel',
          ]),
        },
        {
          provide: CommonUtils,
          useValue: jasmine.createSpyObj(CommonUtils, [
            'convertBase64toPdf',
            'updateBannerType',
            'updateBanner',
            'updateLoadingModal',
          ]),
        },
      ],
    }).compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ExceptionSummaryComponent);
    component = fixture.componentInstance;
    component.displayData = MOCK_DISPLAY_DATA;
    exceptionsServiceSpy = TestBed.inject(
      ExceptionsService,
    ) as jasmine.SpyObj<ExceptionsService>;
    exceptionsServiceSpy.printOtherExceptionsLabel.and.returnValue(of());
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    component.dataSource = new MatTableDataSource<SummaryItem>([
      {
        trackingNumber: '',
        shipperId: '',
        selectedServiceLevel: '',
      },
    ]);

    component.displayData = {
      eventType: '',
      reason: '',
      status: '',
      resolution: '',
      tableData: [
        {
          originalTrackno: '',
          originalShipper: '',
          originalTracknoIs1Z: false,
        },
      ],
    };

    component.labelData = [
      {
        txID: '',
        labelType: '',
      },
    ];

    fixture.detectChanges();
  });

  it('should create', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();
  });

  xit('should initialize table data on ngOnInit', () => {
    component.ngOnInit();
    expect(component.dataSource.data.length).toBe(1);
    expect(component.originalAddressValue).toBeDefined();
  });

  it('should correctly detect when all rows are selected', () => {
    component.ngOnInit();
    component.selection.select(...component.dataSource.data);
    expect(component.isAllSelected()).toBeTrue();
  });

  it('should toggle selection with masterToggle', () => {
    component.ngOnInit();
    component.masterToggle();
    expect(component.selection.selected.length).toBe(1);
    component.masterToggle();
    expect(component.selection.selected.length).toBe(0);
  });

  it('should emit buttonClick when clickButton is called', () => {
    spyOn(component.buttonClick, 'emit');
    component.clickButton(BUTTON_ACTION.NEXT);
    expect(commonUtilSpy.updateBanner).toHaveBeenCalledWith(false);
    expect(component.buttonClick.emit).toHaveBeenCalledWith(BUTTON_ACTION.NEXT);
  });

  it('should call printLabel and update banner', () => {
    const mockReturn = { data: { id: 1 }, filename: 'label.pdf' };
    component.printLabel(mockReturn as any);
    expect(exceptionsServiceSpy.printOtherExceptionsLabel).toHaveBeenCalled();
  });

  xit('should reprint selected labels', () => {
    component.ngOnInit();
    component.selection.select(...component.dataSource.data);

    component.reprintLabels();
    expect(commonUtilSpy.updateLoadingModal).toHaveBeenCalledWith(true);
    expect(commonUtilSpy.updateBannerType).toHaveBeenCalledWith(
      BANNER_TYPE.LABEL_PRINTED,
    );
  });

  xit('should return correct header and value for status', () => {
    expect(component.statusResolutionHeader).toBe(component.CONSTANTS.STATUS);
    expect(component.statusResolutionValue).toBe('Active');
  });

  xit('should format address correctly', () => {
    const formatted = (component as any).formatAddress(
      component.displayData.originalAddress,
    );
    expect(formatted[0]).toContain('John Doe');
    expect(formatted[1]).toContain('123 Main St');
  });
});
