import {
  provideHttpClient,
  withInterceptorsFromDi,
} from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormControl } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import {
  BrowserAnimationsModule,
  NoopAnimationsModule,
} from '@angular/platform-browser/animations';
import { of } from 'rxjs';
import { TableColumn } from 'src/app/core/models/common/table-column.model';
import { InboundScanService } from 'src/app/core/services/inbound/inbound/inbound-scan.service';
import { CommonUtils } from 'src/app/core/utils/common/common.utils';
import { MOCK_INBOUND_SCAN_RESPONSE } from '../../shared/mock-api-return-values.constants';
import { InboundScanComponent } from './inbound-scan.component';
import {
  ColumnIds,
  InboundScan,
  MOCK_TABLE_CONSTS,
} from './inbound-scan.constants';

describe('InboundScanComponent', () => {
  let component: InboundScanComponent;
  let fixture: ComponentFixture<InboundScanComponent>;
  let inboundScanService: jasmine.SpyObj<InboundScanService>;
  let commonUtilSpy: jasmine.SpyObj<CommonUtils>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        InboundScanComponent,
        BrowserAnimationsModule,
        NoopAnimationsModule,
      ],
      providers: [
        {
          provide: InboundScanService,
          useValue: jasmine.createSpyObj(InboundScanService, [
            'addInboundScan',
          ]),
        },
        provideNativeDateAdapter(),
        provideHttpClient(withInterceptorsFromDi()),
        provideHttpClientTesting(),
      ],
    }).compileComponents();
  });
  beforeEach(() => {
    fixture = TestBed.createComponent(InboundScanComponent);
    component = fixture.componentInstance;
    commonUtilSpy = TestBed.inject(CommonUtils) as jasmine.SpyObj<CommonUtils>;
    inboundScanService = TestBed.inject(
      InboundScanService,
    ) as jasmine.SpyObj<InboundScanService>;
    fixture.detectChanges();
  });
  it('should create', () => {
    expect(component).toBeTruthy();
  });
  describe('search', () => {
    it('should search for given string', () => {
      // component.childTable = { dataSource: { data: MOCK_TABLE_CONSTS } };
      fixture.detectChanges();

      spyOn(commonUtilSpy, 'searchFilter');
      component.search();

      expect(commonUtilSpy.searchFilter).toHaveBeenCalled();
    });
  });
  describe('onStatusChangeForDropdowns', () => {
    it('should change status when dropdown options change', () => {
      // component.childTable = { dataSource: { data: MOCK_TABLE_CONSTS } };
      fixture.detectChanges();
      const field: TableColumn = {
        itemId: ColumnIds.SORT_CODE,
        ids: [{ id: '1', selected: false }],
        formControl: new FormControl(''),
      };
      spyOn(component, 'search');
      component.onStatusChangeForDropdowns('', field);
      expect(component.search).toHaveBeenCalled();
    });
  });
  describe('addInboundScan', () => {
    const inboundScanRequest = [
      {
        trackingNumber: '1Z9372547252222222',
        sortDate: 'March 25, 2024',
        sortCode: 'D1',
      },
    ] as InboundScan[];
    it('should add enhanced InboundScan', () => {
      // component.childTable = { dataSource: { data: MOCK_TABLE_CONSTS } };
      fixture.detectChanges();
      inboundScanService.addInboundScan.and.returnValue(
        of(MOCK_INBOUND_SCAN_RESPONSE),
      );
      component.addInboundScan(inboundScanRequest);

      expect(component.tableData()).toEqual(MOCK_TABLE_CONSTS);
    });
  });
});
